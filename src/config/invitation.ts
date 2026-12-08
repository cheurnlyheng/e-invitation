import type { L10n } from "@/lib/i18n";

/**
 * Everything that changes from wedding to wedding lives in this file.
 * All names, dates, venues and bank details below are PLACEHOLDERS, and the
 * photos / artwork in public/ref are temporary stand-ins from the reference
 * template that must be replaced before the link is shared publicly.
 * Khmer text is a draft and should be proofread by a native speaker.
 */

export type EventInfo = {
  id: string;
  title: L10n;
  /** Local venue date "YYYY-MM-DD" and 24h time "HH:mm" (Cambodia, UTC+7). */
  date: string;
  time: string;
  durationMin: number;
  venue: L10n;
  address: L10n;
  /** Google Maps search text; omit to hide the map for this event. */
  mapQuery?: string;
};

export type GiftAccount = {
  id: string;
  label: L10n;
  bank: string;
  accountName: string;
  accountNumber: string;
  /** KHQR / payment QR image from the bank app, e.g. "/gift/aba-qr.png". */
  qr?: string;
  mock?: boolean;
};

export type ScheduleItem = {
  time: string;
  label: L10n;
};

type ScheduleDay = {
  date: string;
  items: ScheduleItem[];
};

const firstDay = "2027-01-16";
const secondDay = "2027-01-17";
const ceremonyTime = "07:00";
const receptionTime = "17:00";
const familyHome = { km: "គេហដ្ឋានខាងកូនស្រី", en: "Bride's Family Home" };

export type Person = {
  name: L10n;
  fullName: L10n;
  parents: { father: L10n; mother: L10n };
};

const gallery = ([
  ["main2", 946, 1800],
  ["main", 1800, 1520],
  ["img_6398", 1198, 1800],
  ["img_6405", 1800, 1198],
  ["img_6406", 1800, 1198],
  ["img_6437", 1198, 1800],
  ["img_6457", 1198, 1800],
  ["img_6466", 1198, 1800],
  ["img_6487", 1198, 1800],
  ["img_6489", 1198, 1800],
  ["img_6507", 1198, 1800],
  ["img_6510", 1198, 1800],
  ["img_6542", 1800, 1198],
  ["img_6563", 1198, 1800],
  ["img_6567", 1198, 1800],
  ["img_6598", 1800, 1198],
  ["img_6599", 1198, 1800],
] satisfies [string, number, number][]).map(([name, width, height], i) => ({
  src: `/galleries/${name}.webp`,
  width,
  height,
  alt: { km: `រូបភាពទី ${i + 1}`, en: `Wedding photo ${i + 1}` } satisfies L10n,
}));

export const invitation = {
  couple: {
    groom: {
      name: { km: "សុខច័ន្ទ", en: "Sokchan" },
      fullName: { km: "ផាន់ សុខច័ន្ទ", en: "Phann Sokchan" },
      parents: {
        father: { km: "ផាន់ គឹមអេង", en: "Phann KemAeng" },
        mother: { km: "ហួត ចាន់ធឿន", en: "Hout ChanTheoun" },
      },
    },
    bride: {
      name: { km: "ដាលីន", en: "Dalin" },
      fullName: { km: "សុខុម ដាលីន", en: "Sokhom Dalin" },
      parents: {
        father: { km: "សុខ​ សុខុម", en: "Sok Sokhom" },
        mother: { km: "ច្រឹក ង៉ែត", en: "Jruek Ngaet" },
      },
    },
  } satisfies Record<"groom" | "bride", Person>,

  events: [
    {
      id: "ceremony",
      title: { km: "ពិធីមង្គលការ", en: "Wedding Ceremony" },
      date: secondDay,
      time: ceremonyTime,
      durationMin: 300,
      venue: familyHome,
      address: { km: "ក្រុងភ្នំពេញ", en: "Phnom Penh" },
    },
    {
      id: "reception",
      title: { km: "ពិធីជប់លៀង", en: "Reception" },
      date: secondDay,
      time: receptionTime,
      durationMin: 240,
      venue: familyHome,
      address: {
        km: "ក្រុងភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា",
        en: "Phnom Penh, Cambodia",
      },
    },
  ] satisfies EventInfo[],

  photos: {
    hero: gallery[0].src,
    gallery,
  },

  schedule: [
    {
      date: firstDay,
      items: [
        { time: "15:00", label: { km: "ពិធីសែនក្រុងពាលី", en: "Krong Peali offering ceremony" } },
        { time: "16:00", label: { km: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត", en: "Monks' blessing and chanting" } },
        { time: "17:00", label: { km: "ពិធីជុំបេឡា និងជាវខាន់ស្លា", en: "Chum Bela and wedding betel ceremony" } },
        { time: "18:30", label: { km: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច", en: "Dinner for guests" } },
      ],
    },
    {
      date: secondDay,
      items: [
        { time: "06:30", label: { km: "ជួបជុំភ្ញៀវកិត្តិយសរៀបចំហែជំនូន", en: "Guests gather for the wedding procession" } },
        { time: ceremonyTime, label: { km: "ពិធីហែជំនូនកំណត់ចូលរោងជ័យ", en: "Wedding procession and ceremonial entrance" } },
        { time: "07:30", label: { km: "ពិធីចៅមហានិយាយជើងការ និងពិសាភោជនាហារពេលព្រឹក", en: "Master of ceremonies' opening remarks and breakfast" } },
        { time: "08:00", label: { km: "ពិធីបំពាក់ចិញ្ចៀន", en: "Ring exchange" } },
        { time: "09:00", label: { km: "ពិធីកាត់សក់បង្កក់សិរី", en: "Hair-cutting blessing" } },
        { time: "11:00", label: { km: "ពិធីសំពះផ្ទឹមចងដៃ បង្វិលពពិល និងព្រះថោងតោងស្បៃ", en: "Hand-tying blessings, candle ritual, and Preah Thong Taong Sbai" } },
        { time: "12:00", label: { km: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់", en: "Lunch for guests" } },
        { time: receptionTime, label: { km: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារនៅគេហដ្ឋានខាងស្រី", en: "Reception dinner at the bride's family home" } },
      ],
    },
  ] satisfies [ScheduleDay, ScheduleDay],

  gifts: [
    {
      id: "aba",
      label: { km: "កូនកំលោះ", en: "Groom" },
      bank: "ABA Bank",
      accountName: "SOK DARA",
      accountNumber: "000 000 000",
      qr: "/gift/aba-qr.png",
      mock: true,
    },
    {
      id: "acleda",
      label: { km: "កូនក្រមុំ", en: "Bride" },
      bank: "ACLEDA Bank",
      accountName: "CHEA SREYNEANG",
      accountNumber: "0000 0000 0000 00",
      qr: "/gift/acleda-qr.png",
      mock: true,
    },
  ] satisfies GiftAccount[],

  music: {
    // Placeholder tune. Replace with a track you have the right to use.
    src: "/audio/nisai.mp3",
    volume: 0.5,
  },

};

export type Invitation = typeof invitation;
