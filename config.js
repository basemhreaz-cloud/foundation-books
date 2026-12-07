/* ------------------------------------------------------------------
   متجر كتب التأسيس — إعدادات المتجر
   Store settings. Edit this file only; no other file needs touching.

   NO PRICES ON THE STORE. This is a decision, not a gap: the store
   shows no price and no shipping figure anywhere. Every order button
   opens WhatsApp with a short message naming the book, and the price
   and shipping are answered there.

   HOW TO CHANGE AN ORDER MESSAGE
   Edit order.text, then regenerate order.url with tools links whatsapp
   so the Arabic stays correctly encoded, and paste the new url here.
   ------------------------------------------------------------------ */

window.STORE = {
  name: { ar: 'كتب التأسيس', en: 'Foundation Books' },
  brand: { ar: 'English Savant Books', en: 'English Savant Books' },
  whatsappDisplay: '01156176205',


  books: {
    l1: {
      order: {
        text: 'السلام عليكم مستر باسم، عايز أطلب كتاب تأسيس الحروف (Level 1 – ABC Foundation).',
        url: 'https://wa.me/201156176205?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%85%D8%B3%D8%AA%D8%B1+%D8%A8%D8%A7%D8%B3%D9%85%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%B7%D9%84%D8%A8+%D9%83%D8%AA%D8%A7%D8%A8+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%A7%D9%84%D8%AD%D8%B1%D9%88%D9%81+%28Level+1+%E2%80%93+ABC+Foundation%29.'
      }
    },
    l2: {
      order: {
        text: 'السلام عليكم مستر باسم، عايز أطلب كتاب تأسيس الأصوات (Level 2 – Phonics).',
        url: 'https://wa.me/201156176205?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%85%D8%B3%D8%AA%D8%B1+%D8%A8%D8%A7%D8%B3%D9%85%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%B7%D9%84%D8%A8+%D9%83%D8%AA%D8%A7%D8%A8+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D8%A7%D8%AA+%28Level+2+%E2%80%93+Phonics%29.'
      }
    },
    l3: {
      order: {
        text: 'السلام عليكم مستر باسم، عايز أطلب كتاب تأسيس الجمل (Level 3 – My First Sentences).',
        url: 'https://wa.me/201156176205?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%85%D8%B3%D8%AA%D8%B1+%D8%A8%D8%A7%D8%B3%D9%85%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%B7%D9%84%D8%A8+%D9%83%D8%AA%D8%A7%D8%A8+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%A7%D9%84%D8%AC%D9%85%D9%84+%28Level+3+%E2%80%93+My+First+Sentences%29.'
      }
    },
    all: {
      order: {
        text: 'السلام عليكم مستر باسم، عايز أستفسر عن كتب التأسيس التلاتة (الحروف، الأصوات، الجمل).',
        url: 'https://wa.me/201156176205?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%85%D8%B3%D8%AA%D8%B1+%D8%A8%D8%A7%D8%B3%D9%85%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%B3%D8%AA%D9%81%D8%B3%D8%B1+%D8%B9%D9%86+%D9%83%D8%AA%D8%A8+%D8%A7%D9%84%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%A7%D9%84%D8%AA%D9%84%D8%A7%D8%AA%D8%A9+%28%D8%A7%D9%84%D8%AD%D8%B1%D9%88%D9%81%D8%8C+%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D8%A7%D8%AA%D8%8C+%D8%A7%D9%84%D8%AC%D9%85%D9%84%29.'
      }
    }
  },

};
