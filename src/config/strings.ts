import type { L10n } from "@/lib/i18n";

/** Fixed interface wording. Khmer is a draft; have a native speaker proofread it. */
export const ui = {
  cover: {
    invites: { km: "សូមគោរពអញ្ជើញ", en: "Cordially Invites" },
    open: { km: "បើក", en: "Open" },
  },
  info: {
    title: { km: "ព័ត៌មានពិធី", en: "Ceremony Info" },
    mrMrs: { km: "លោក និង លោកស្រី", en: "Mr. & Mrs." },
    together: {
      km: "ឪពុកម្តាយទាំងសងខាងសូមគោរពអញ្ជើញ\nលោកអ្នកចូលរួមក្នុងពិធីអាពាហ៍ពិពាហ៍",
      en: "Together with our families\nwe invite you to our wedding",
    },
    at: { km: "", en: "At" },
  },
  // Used on the downloadable QR card made in the dashboard
  card: {
    eyebrow: { km: "សិរីមង្គលអាពាហ៍ពិពាហ៍", en: "The Wedding Of" },
    scan: { km: "ស្កេនដើម្បីបើកសំបុត្រអញ្ជើញ", en: "Scan to open the invitation" },
  },
  gallery: { title: { km: "កម្រងរូបភាព", en: "Photo Gallery" } },
  reception: {
    title: { km: "ព័ត៌មានពិធីជប់លៀង", en: "Reception Info" },
    takePlace: { km: "ពិធីជប់លៀងប្រព្រឹត្តទៅនៅម៉ោង៖", en: "The reception will take place at:" },
    countdown: { km: "រាប់ថយក្រោយ", en: "Countdown" },
    days: { km: "ថ្ងៃ", en: "days" },
    hours: { km: "ម៉ោង", en: "hours" },
    minutes: { km: "នាទី", en: "min" },
    seconds: { km: "វិនាទី", en: "sec" },
    today: { km: "ថ្ងៃមង្គលការបានមកដល់ហើយ!", en: "The big day is here!" },
    addToCalendar: { km: "បន្ថែមទៅប្រតិទិន", en: "Add to Calendar" },
  },
  venue: {
    title: { km: "ទីតាំងពិធីជប់លៀង", en: "Wedding Reception Venue" },
    directions: { km: "ចង្អុលផ្លូវ", en: "Get directions" },
  },
  dressCode: { title: { km: "ពណ៌សម្លៀកបំពាក់", en: "Dress Code" } },
  schedule: {
    title: { km: "កម្មវិធីថ្ងៃមង្គលការ", en: "Wedding Schedule" },
    day: { km: "កម្មវិធីទី", en: "Day " },
  },
  guestbook: {
    title: { km: "សៀវភៅជូនពរ", en: "Guestbook" },
    name: { km: "បញ្ចូលឈ្មោះរបស់អ្នក*", en: "Enter your name*" },
    message: { km: "សរសេរពាក្យជូនពរ*", en: "Enter your wishes*" },
    send: { km: "ផ្ញើពាក្យជូនពរ", en: "Send Wishes" },
    sending: { km: "កំពុងផ្ញើ...", en: "Sending..." },
    sent: { km: "សូមអរគុណសម្រាប់ពាក្យជូនពរ!", en: "Thank you for your wishes!" },
    error: { km: "មានបញ្ហា សូមព្យាយាមម្តងទៀត", en: "Something went wrong. Please try again." },
    required: { km: "សូមបំពេញឈ្មោះ និងពាក្យជូនពរ", en: "Please add your name and wishes" },
  },
  gift: {
    title: { km: "ចំណងដៃ", en: "Gift Box" },
    open: { km: "បើកប្រអប់អំណោយ", en: "Open gift box" },
    tap: { km: "ចុចដើម្បីបើក", en: "Tap to open" },
    qrAlt: { km: "កូដ QR សម្រាប់ចំណងដៃ", en: "Gift QR code" },
    saveQr: { km: "រក្សាទុក QR", en: "Save QR" },
    mockQr: { km: "កូដ QR សម្រាប់សាកល្បងប៉ុណ្ណោះ។ សូមកុំប្រើដើម្បីផ្ទេរប្រាក់។", en: "Demo QR code. Please do not send money." },
    downloadQr: { km: "ទាញយក QR", en: "Download QR" },
    openQr: { km: "បើករូបភាព", en: "Open image" },
    saveQrFallback: { km: "សូមទាញយក QR ឬបើករូបភាពដើម្បីរក្សាទុក។", en: "Download the QR or open the image to save it." },
    close: { km: "បិទ", en: "Close" },
  },
  closing: {
    thanksTitle: { km: "សេចក្តីថ្លែងអំណរគុណ", en: "With Gratitude" },
    thanks: {
      km: "សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅ ចំពោះការអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយសក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស-កូនស្រីរបស់យើងខ្ញុំ។ យើងខ្ញុំសូមគោរពជូនពរដល់ភ្ញៀវកិត្តិយសទាំងអស់ សូមប្រកបតែភាពសុខដុម ចម្រុងចម្រើន និងសុភមង្គលក្នុងក្រុមគ្រួសារជានិច្ចនិរន្តរ៍។",
      en: "We extend our deepest gratitude to you for joining us as honored guests at the wedding of our son and daughter. We wish you and your families lasting harmony, prosperity, and happiness.",
    },
    apologyTitle: { km: "លិខិតសូមអភ័យទោស", en: "A Note from Our Families" },
    apology: {
      km: "យើងខ្ញុំជាមាតា បិតា កូនប្រុស-កូនស្រី សូមអភ័យទោសក្នុងករណីពុំបានជូនសំបុត្រអញ្ជើញដោយផ្ទាល់។ សូម ឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយសក្នុង ពិធីរៀបអាពាហ៍ពិពាហ៍កូនប្រុស-កូនស្រី របស់យើងខ្ញុំដោយមេត្រីភាព។",
      en: "We, the parents and the couple, kindly ask your understanding if we were unable to deliver your invitation in person. We warmly invite you to join us as distinguished and honored guests as we celebrate our children’s wedding.",
    },
  },
  lightbox: {
    close: { km: "បិទ", en: "Close lightbox" },
    prev: { km: "រូបមុន", en: "Previous image" },
    next: { km: "រូបបន្ទាប់", en: "Next image" },
  },
  music: { on: { km: "បិទតន្ត្រី", en: "Pause music" }, off: { km: "បើកតន្ត្រី", en: "Play music" } },
} satisfies Record<string, Record<string, L10n>>;
