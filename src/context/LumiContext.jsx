import { useEffect, useState, useCallback, useMemo } from 'react';
import { LumiContext } from './useLumi';
import { translations } from '../i18n/translations';
import { initialSeedData, todayISO } from '../data/seedData';
import { sendTelegramMessage } from '../services/telegram';

const STORAGE_KEY = 'lumi_kindergarten_state_v1';
const AUTH_KEY = 'lumi_admin_auth';
const THEME_KEY = 'lumi_theme';
const LANG_KEY = 'lumi_lang';

const uid = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

export function LumiProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light');
  const [lang, setLang] = useState(() => localStorage.getItem(LANG_KEY) || 'uz');
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_KEY) === 'true' || localStorage.getItem(AUTH_KEY) === 'true',
  );
  const [toasts, setToasts] = useState([]);

  const [store, setStore] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const seedPhotoMap = Object.fromEntries(initialSeedData.children.map((c) => [c.id, c.photo]));
        return {
          ...initialSeedData,
          ...parsed,
          children: (parsed.children || initialSeedData.children).map((c) => ({
            ...c,
            photo: c.photo || seedPhotoMap[c.id] || '',
          })),
          telegramConfig: {
            ...initialSeedData.telegramConfig,
            ...(parsed.telegramConfig || {}),
          },
        };
      }
    } catch {
      // Fallback to seed data
    }
    return initialSeedData;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }, [store]);

  const notify = useCallback((message, type = 'success') => {
    const id = uid('toast');
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const loginAdmin = useCallback((login, code) => {
    if (login.trim() === 'lumi' && code.trim() === '1111') {
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_KEY, 'true');
      sessionStorage.setItem(AUTH_KEY, 'true');
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_KEY);
  }, []);

  const dispatchTelegram = useCallback(
    async (text, customConfig) => {
      const cfg = customConfig || store.telegramConfig;
      const result = await sendTelegramMessage(text, cfg);
      const entry = {
        id: uid('tg'),
        time: new Date().toLocaleString(),
        text,
        status: result.ok ? 'sent' : 'failed',
        error: result.error || null,
      };
      setStore((prev) => ({
        ...prev,
        telegramLogs: [entry, ...(prev.telegramLogs || [])].slice(0, 40),
      }));
      return result;
    },
    [store.telegramConfig],
  );

  // Children CRUD
  const addChild = useCallback((child) => {
    const newChild = {
      ...child,
      id: uid('ch'),
      age: Number(child.age) || 3,
      monthlyFee: Number(child.monthlyFee) || 3200000,
      paidAmount: Number(child.paidAmount) || 0,
      joinDate: child.joinDate || todayISO(),
    };
    setStore((prev) => ({ ...prev, children: [newChild, ...prev.children] }));
    return newChild;
  }, []);

  const updateChild = useCallback((id, patch) => {
    setStore((prev) => ({
      ...prev,
      children: prev.children.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  }, []);

  const deleteChild = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      children: prev.children.filter((c) => c.id !== id),
    }));
  }, []);

  // Groups CRUD
  const addGroup = useCallback((group) => {
    const newGroup = {
      ...group,
      id: uid('grp'),
      capacity: Number(group.capacity) || 14,
      description: group.description || { uz: '', ru: '', en: '' },
    };
    setStore((prev) => ({ ...prev, groups: [...prev.groups, newGroup] }));
    return newGroup;
  }, []);

  const updateGroup = useCallback((id, patch) => {
    setStore((prev) => ({
      ...prev,
      groups: prev.groups.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    }));
  }, []);

  const deleteGroup = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      groups: prev.groups.filter((g) => g.id !== id),
    }));
  }, []);

  // Payments + Kassa sync
  const addPayment = useCallback(
    async (payment) => {
      const amount = Number(payment.amount) || 0;
      const newPay = {
        ...payment,
        id: uid('pay'),
        amount,
        date: payment.date || todayISO(),
      };
      let childName = '';
      setStore((prev) => {
        const target = prev.children.find((c) => c.id === payment.childId);
        childName = target?.fullName || '';
        return {
          ...prev,
          payments: [newPay, ...prev.payments],
          children: prev.children.map((c) =>
            c.id === payment.childId ? { ...c, paidAmount: Number(c.paidAmount) + amount } : c,
          ),
          kassaEntries: [
            {
              id: uid('kas'),
              type: 'in',
              title: `To‘lov: ${childName || payment.childId} (${payment.month || ''})`,
              amount,
              date: newPay.date,
              method: payment.method || 'Naqd',
            },
            ...prev.kassaEntries,
          ],
        };
      });

      if (store.telegramConfig?.autoPayment) {
        await dispatchTelegram(
          `💰 <b>Lumi — Yangi to‘lov!</b>\n👶 Bola: ${childName || payment.childId}\n💵 Summa: ${amount.toLocaleString()} so‘m\n💳 Usul: ${payment.method}\n📅 Sana: ${newPay.date}`,
        );
      }
    },
    [dispatchTelegram, store.telegramConfig?.autoPayment],
  );

  // Expenses + Kassa sync
  const addExpense = useCallback(
    async (expense) => {
      const amount = Number(expense.amount) || 0;
      const newExp = {
        ...expense,
        id: uid('exp'),
        amount,
        date: expense.date || todayISO(),
      };
      setStore((prev) => ({
        ...prev,
        expenses: [newExp, ...prev.expenses],
        kassaEntries: [
          {
            id: uid('kas'),
            type: 'out',
            title: `Chiqim: ${expense.title}`,
            amount,
            date: newExp.date,
            method: expense.category || 'Rasxod',
          },
          ...prev.kassaEntries,
        ],
      }));
      if (store.telegramConfig?.autoExpense) {
        await dispatchTelegram(
          `📉 <b>Lumi — Yangi chiqim</b>\n📌 Nomi: ${expense.title}\n📂 Yo‘nalish: ${expense.category}\n💸 Summa: ${amount.toLocaleString()} so‘m`,
        );
      }
    },
    [dispatchTelegram, store.telegramConfig?.autoExpense],
  );

  const deleteExpense = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  }, []);

  // Manual Kassa entry
  const addKassaEntry = useCallback((entry) => {
    const item = {
      ...entry,
      id: uid('kas'),
      amount: Number(entry.amount) || 0,
      date: entry.date || todayISO(),
    };
    setStore((prev) => ({ ...prev, kassaEntries: [item, ...prev.kassaEntries] }));
  }, []);

  // Warehouse
  const addWarehouseItem = useCallback((item) => {
    const newItem = {
      ...item,
      id: uid('wh'),
      quantity: Number(item.quantity) || 0,
      minStock: Number(item.minStock) || 5,
    };
    setStore((prev) => ({ ...prev, warehouse: [newItem, ...prev.warehouse] }));
  }, []);

  const adjustWarehouseQty = useCallback((id, delta) => {
    setStore((prev) => ({
      ...prev,
      warehouse: prev.warehouse.map((w) =>
        w.id === id ? { ...w, quantity: Math.max(0, Number(w.quantity) + delta) } : w,
      ),
    }));
  }, []);

  const deleteWarehouseItem = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      warehouse: prev.warehouse.filter((w) => w.id !== id),
    }));
  }, []);

  // Staff (NO PHOTOS)
  const addStaffMember = useCallback((member) => {
    const accents = ['sky', 'sun', 'mint'];
    const newMember = {
      ...member,
      id: uid('stf'),
      experience: Number(member.experience) || 1,
      salary: Number(member.salary) || 4000000,
      accent: member.accent || accents[Math.floor(Math.random() * accents.length)],
      role: typeof member.role === 'string' ? { uz: member.role, ru: member.role, en: member.role } : member.role,
      bio: typeof member.bio === 'string' ? { uz: member.bio, ru: member.bio, en: member.bio } : member.bio || { uz: '', ru: '', en: '' },
    };
    setStore((prev) => ({ ...prev, staff: [...prev.staff, newMember] }));
  }, []);

  const deleteStaffMember = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      staff: prev.staff.filter((s) => s.id !== id),
    }));
  }, []);

  // Activities
  const addActivity = useCallback((act) => {
    setStore((prev) => ({ ...prev, activities: [...prev.activities, { ...act, id: uid('act') }] }));
  }, []);

  const deleteActivity = useCallback((id) => {
    setStore((prev) => ({ ...prev, activities: prev.activities.filter((a) => a.id !== id) }));
  }, []);

  // Food Menu update
  const updateMenuDay = useCallback((id, patch) => {
    setStore((prev) => ({
      ...prev,
      menu: prev.menu.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  }, []);

  // Attendance
  const setChildAttendance = useCallback((date, childId, status) => {
    setStore((prev) => ({
      ...prev,
      attendance: {
        ...prev.attendance,
        [date]: {
          ...(prev.attendance[date] || {}),
          [childId]: status,
        },
      },
    }));
  }, []);

  const markAllAttendance = useCallback((date, childIds, status) => {
    setStore((prev) => {
      const nextDay = { ...(prev.attendance[date] || {}) };
      childIds.forEach((id) => {
        nextDay[id] = status;
      });
      return {
        ...prev,
        attendance: {
          ...prev.attendance,
          [date]: nextDay,
        },
      };
    });
  }, []);

  // Inquiries from Landing Contact Page
  const addInquiry = useCallback((inquiry) => {
    const item = {
      ...inquiry,
      id: uid('inq'),
      date: todayISO(),
      status: 'new',
    };
    setStore((prev) => ({
      ...prev,
      inquiries: [item, ...(prev.inquiries || [])],
    }));
    return item;
  }, []);

  const updateInquiryStatus = useCallback((id, status) => {
    setStore((prev) => ({
      ...prev,
      inquiries: (prev.inquiries || []).map((inq) => (inq.id === id ? { ...inq, status } : inq)),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setStore(initialSeedData);
  }, []);

  // Telegram config
  const updateTelegramConfig = useCallback((patch) => {
    setStore((prev) => ({
      ...prev,
      telegramConfig: { ...prev.telegramConfig, ...patch },
    }));
  }, []);

  const t = translations[lang] || translations.uz;

  const kassaSummary = useMemo(() => {
    const totalIn = store.kassaEntries
      .filter((k) => k.type === 'in')
      .reduce((acc, k) => acc + Number(k.amount || 0), 0);
    const totalOut = store.kassaEntries
      .filter((k) => k.type === 'out')
      .reduce((acc, k) => acc + Number(k.amount || 0), 0);
    return { totalIn, totalOut, balance: totalIn - totalOut };
  }, [store.kassaEntries]);

  const debtors = useMemo(
    () =>
      store.children
        .map((c) => ({ ...c, debt: Math.max(0, Number(c.monthlyFee) - Number(c.paidAmount)) }))
        .filter((c) => c.debt > 0),
    [store.children],
  );

  const value = {
    theme,
    toggleTheme,
    lang,
    setLang,
    t,
    isAuthenticated,
    loginAdmin,
    logoutAdmin,
    store,
    kassaSummary,
    debtors,
    toasts,
    notify,
    dispatchTelegram,
    addChild,
    updateChild,
    deleteChild,
    addGroup,
    updateGroup,
    deleteGroup,
    addPayment,
    addExpense,
    deleteExpense,
    addKassaEntry,
    addWarehouseItem,
    adjustWarehouseQty,
    deleteWarehouseItem,
    addStaffMember,
    deleteStaffMember,
    addActivity,
    deleteActivity,
    updateMenuDay,
    setChildAttendance,
    markAllAttendance,
    addInquiry,
    updateInquiryStatus,
    resetDemoData,
    updateTelegramConfig,
  };

  return <LumiContext.Provider value={value}>{children}</LumiContext.Provider>;
}

