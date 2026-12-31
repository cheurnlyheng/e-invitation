import type { L10n } from "@/lib/i18n";

/**
 * Everything that changes from wedding to wedding lives in this file.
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
  address?: L10n;
  /** Google Maps coordinates or search text. */
  mapQuery?: string;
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
  ["main5", 1198, 1800],
  ["main4", 1230, 1800],
  ["img_7335", 1198, 1800],
  ["dsc_5367", 1198, 1800],
  ["img_7330", 1198, 1800],
  ["dsc_5615", 1198, 1800],
  ["img_7333", 1198, 1800],
  ["photo_2026-12-31_12-11-00", 1197, 1800],
  ["img_7329", 1800, 1197],
  ["img_7317", 1198, 1800],
  ["img_7313", 1800, 1198],
  ["img_7318", 1198, 1800],
  ["dsc_4647", 1198, 1800],
  ["img_7321", 1198, 1800],
  ["img_7322", 1198, 1800],
  ["img_7323", 1198, 1800],
  ["img_7144", 1800, 1012],
  ["img_7065", 1800, 1012],
  ["img_7100", 1800, 1012],
  ["img_7072", 1800, 1012],
  ["img_7103", 1800, 1012],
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
        mother: { km: "ហួត ច័ន្ទធឿន", en: "Hout ChanTheoun" },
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
    },
    {
      id: "reception",
      title: { km: "ពិធីជប់លៀង", en: "Reception" },
      date: secondDay,
      time: receptionTime,
      durationMin: 240,
      venue: familyHome,
      mapQuery: "11.3046909,104.9686605",
    },
  ] satisfies EventInfo[],

  photos: {
    hero: { ...gallery[0], zoom: 1.5, origin: "55% 76%" },
    gallery,
  },

  dressCode: [
    { color: "#fdfbd4", label: { km: "ពណ៌គ្រីម", en: "Cream" } },
    { color: "#808000", label: { km: "ពណ៌បៃតងអូលីវ", en: "Olive" } },
    { color: "#ff2c2c", label: { km: "ពណ៌ក្រហម", en: "Red" } },
  ] satisfies { color: string; label: L10n }[],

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

  gift: {
    qr: "/gift/shared-khqr.png",
    mock: false,
  },

  music: {
    src: "/audio/soriya.mp3",
    volume: 0.5,
  },

};

export type Invitation = typeof invitation;
