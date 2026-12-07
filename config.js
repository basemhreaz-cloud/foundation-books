/* ------------------------------------------------------------------
   متجر كتب التأسيس — إعدادات المتجر
   Store settings. Edit this file only; no other file needs touching.

   HOW TO ADD A PRICE
   Set price: 80 (a number) on a book below. The price line then shows
   on the home page and on that book's page. Leave price: null and the
   store shows no price at all.

   HOW TO ADD SHIPPING
   Set shipping.fee to a number (e.g. 50) for a flat fee, or leave it
   null and keep the note text, which is what the store shows now.
   Optionally set shipping.freeOver to an amount.

   HOW TO CHANGE AN ORDER MESSAGE
   order.url is the ready-made WhatsApp link. If you change order.text,
   regenerate the link with tools links whatsapp so the Arabic stays
   correctly encoded, then paste the new url here.
   ------------------------------------------------------------------ */

window.STORE = {
  name: { ar: 'كتب التأسيس', en: 'Foundation Books' },
  brand: { ar: 'English Seventh Books', en: 'English Seventh Books' },
  whatsappDisplay: '01156176205',

  currency: { code: 'EGP', ar: 'ج.م', en: 'EGP' },

  books: {
    l1: {
      price: null,
      order: {
        text: 'السلام عليكم مستر باسم، عايز أطلب كتاب تأسيس الحروف (Level 1 – ABC Foundation).',
        url: 'https://wa.me/201156176205?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%85%D8%B3%D8%AA%D8%B1+%D8%A8%D8%A7%D8%B3%D9%85%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%B7%D9%84%D8%A8+%D9%83%D8%AA%D8%A7%D8%A8+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%A7%D9%84%D8%AD%D8%B1%D9%88%D9%81+%28Level+1+%E2%80%93+ABC+Foundation%29.'
      }
    },
    l2: {
      price: null,
      order: {
        text: 'السلام عليكم مستر باسم، عايز أطلب كتاب تأسيس الأصوات (Level 2 – Phonics).',
        url: 'https://wa.me/201156176205?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85+%D8%B9%D9%84%D9%8A%D9%83%D9%85+%D9%85%D8%B3%D8%AA%D8%B1+%D8%A8%D8%A7%D8%B3%D9%85%D8%8C+%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%B7%D9%84%D8%A8+%D9%83%D8%AA%D8%A7%D8%A8+%D8%AA%D8%A3%D8%B3%D9%8A%D8%B3+%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D8%A7%D8%AA+%28Level+2+%E2%80%93+Phonics%29.'
      }
    },
    l3: {
      price: null,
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

  shipping: {
    fee: null,
    freeOver: null,
    note: {
      ar: 'السعر والشحن بيتبعتوا لك على واتساب قبل تأكيد الطلب.',
      en: 'The price and the shipping cost are sent to you on WhatsApp before you confirm.'
    }
  }
};
