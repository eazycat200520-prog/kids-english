/* Content for the kids English app. No external assets: every picture is an emoji. */
window.DATA = {
  letters: [
    { l: 'A', w: 'Apple',    em: '🍎', ar: 'تفاحة' },
    { l: 'B', w: 'Ball',     em: '⚽', ar: 'كورة' },
    { l: 'C', w: 'Cat',      em: '🐱', ar: 'قطة' },
    { l: 'D', w: 'Dog',      em: '🐶', ar: 'كلب' },
    { l: 'E', w: 'Egg',      em: '🥚', ar: 'بيضة' },
    { l: 'F', w: 'Fish',     em: '🐟', ar: 'سمكة' },
    { l: 'G', w: 'Goat',     em: '🐐', ar: 'عنزة' },
    { l: 'H', w: 'Hat',      em: '🎩', ar: 'قبعة' },
    { l: 'I', w: 'Ice cream',em: '🍦', ar: 'آيس كريم' },
    { l: 'J', w: 'Juice',    em: '🧃', ar: 'عصير' },
    { l: 'K', w: 'Key',      em: '🔑', ar: 'مفتاح' },
    { l: 'L', w: 'Lion',     em: '🦁', ar: 'أسد' },
    { l: 'M', w: 'Moon',     em: '🌙', ar: 'قمر' },
    { l: 'N', w: 'Nose',     em: '👃', ar: 'أنف' },
    { l: 'O', w: 'Orange',   em: '🍊', ar: 'برتقانة' },
    { l: 'P', w: 'Pen',      em: '🖊️', ar: 'قلم' },
    { l: 'Q', w: 'Queen',    em: '👑', ar: 'ملكة' },
    { l: 'R', w: 'Rabbit',   em: '🐰', ar: 'أرنب' },
    { l: 'S', w: 'Sun',      em: '☀️', ar: 'شمس' },
    { l: 'T', w: 'Tree',     em: '🌳', ar: 'شجرة' },
    { l: 'U', w: 'Umbrella', em: '☂️', ar: 'شمسية' },
    { l: 'V', w: 'Van',      em: '🚐', ar: 'عربية' },
    { l: 'W', w: 'Water',    em: '💧', ar: 'مية' },
    { l: 'X', w: 'Box',      em: '📦', ar: 'علبة' },
    { l: 'Y', w: 'Yo-yo',    em: '🪀', ar: 'يويو' },
    { l: 'Z', w: 'Zebra',    em: '🦓', ar: 'حمار وحشي' }
  ],

  themes: [
    { id: 'family', name: 'Family', ar: 'العيلة', em: '👨‍👩‍👧', words: [
      { w: 'Mom',     em: '👩', ar: 'ماما' },
      { w: 'Dad',     em: '👨', ar: 'بابا' },
      { w: 'Baby',    em: '👶', ar: 'بيبي' },
      { w: 'Brother', em: '👦', ar: 'أخويا' },
      { w: 'Sister',  em: '👧', ar: 'أختي' },
      { w: 'Grandma', em: '👵', ar: 'تيتة' },
      { w: 'Grandpa', em: '👴', ar: 'جدو' }
    ]},
    { id: 'colours', name: 'Colours', ar: 'الألوان', em: '🎨', words: [
      { w: 'Red',    em: '🔴', ar: 'أحمر' },
      { w: 'Blue',   em: '🔵', ar: 'أزرق' },
      { w: 'Green',  em: '🟢', ar: 'أخضر' },
      { w: 'Yellow', em: '🟡', ar: 'أصفر' },
      { w: 'Orange', em: '🟠', ar: 'برتقاني' },
      { w: 'Purple', em: '🟣', ar: 'بنفسجي' },
      { w: 'Black',  em: '⚫', ar: 'أسود' },
      { w: 'White',  em: '⚪', ar: 'أبيض' }
    ]},
    { id: 'numbers', name: 'Numbers', ar: 'الأرقام', em: '🔢', words: [
      { w: 'One',   em: '1️⃣', ar: 'واحد' },
      { w: 'Two',   em: '2️⃣', ar: 'اتنين' },
      { w: 'Three', em: '3️⃣', ar: 'تلاتة' },
      { w: 'Four',  em: '4️⃣', ar: 'أربعة' },
      { w: 'Five',  em: '5️⃣', ar: 'خمسة' },
      { w: 'Six',   em: '6️⃣', ar: 'ستة' },
      { w: 'Seven', em: '7️⃣', ar: 'سبعة' },
      { w: 'Eight', em: '8️⃣', ar: 'تمانية' },
      { w: 'Nine',  em: '9️⃣', ar: 'تسعة' },
      { w: 'Ten',   em: '🔟', ar: 'عشرة' }
    ]},
    { id: 'animals', name: 'Animals', ar: 'الحيوانات', em: '🐘', words: [
      { w: 'Cat',    em: '🐱', ar: 'قطة' },
      { w: 'Dog',    em: '🐶', ar: 'كلب' },
      { w: 'Cow',    em: '🐮', ar: 'بقرة' },
      { w: 'Duck',   em: '🦆', ar: 'بطة' },
      { w: 'Bird',   em: '🐦', ar: 'عصفور' },
      { w: 'Fish',   em: '🐟', ar: 'سمكة' },
      { w: 'Horse',  em: '🐴', ar: 'حصان' },
      { w: 'Sheep',  em: '🐑', ar: 'خروف' },
      { w: 'Lion',   em: '🦁', ar: 'أسد' },
      { w: 'Rabbit', em: '🐰', ar: 'أرنب' }
    ]},
    { id: 'food', name: 'Food', ar: 'الأكل', em: '🍽️', words: [
      { w: 'Apple',   em: '🍎', ar: 'تفاحة' },
      { w: 'Banana',  em: '🍌', ar: 'موزة' },
      { w: 'Bread',   em: '🍞', ar: 'عيش' },
      { w: 'Milk',    em: '🥛', ar: 'لبن' },
      { w: 'Egg',     em: '🥚', ar: 'بيضة' },
      { w: 'Rice',    em: '🍚', ar: 'رز' },
      { w: 'Water',   em: '💧', ar: 'مية' },
      { w: 'Cheese',  em: '🧀', ar: 'جبنة' },
      { w: 'Chicken', em: '🍗', ar: 'فراخ' },
      { w: 'Orange',  em: '🍊', ar: 'برتقانة' }
    ]},
    { id: 'school', name: 'School', ar: 'المدرسة', em: '🏫', words: [
      { w: 'Book',    em: '📚', ar: 'كتاب' },
      { w: 'Pen',     em: '🖊️', ar: 'قلم' },
      { w: 'Pencil',  em: '✏️', ar: 'قلم رصاص' },
      { w: 'Bag',     em: '🎒', ar: 'شنطة' },
      { w: 'Chair',   em: '🪑', ar: 'كرسي' },
      { w: 'Scissors',em: '✂️', ar: 'مقص' },
      { w: 'Ruler',   em: '📏', ar: 'مسطرة' },
      { w: 'Teacher', em: '🧑‍🏫', ar: 'مدرسة' },
      { w: 'Clock',   em: '🕐', ar: 'ساعة' },
      { w: 'Crayons', em: '🖍️', ar: 'ألوان' }
    ]}
  ],

  phrases: [
    { t: 'Good morning', em: '☀️', ar: 'صباح الخير' },
    { t: 'Good night',   em: '🌙', ar: 'تصبح على خير' },
    { t: 'Thank you',    em: '🙏', ar: 'شكراً' },
    { t: 'My mom',       em: '👩', ar: 'ماما' },
    { t: 'My dad',       em: '👨', ar: 'بابا' },
    { t: 'Big ball',     em: '⚽', ar: 'كورة كبيرة' },
    { t: 'Small fish',   em: '🐟', ar: 'سمكة صغيرة' },
    { t: 'Red apple',    em: '🍎', ar: 'تفاحة حمرا' },
    { t: 'Blue car',     em: '🚙', ar: 'عربية زرقا' },
    { t: 'Hot milk',     em: '🥛', ar: 'لبن سخن' },
    { t: 'Three cats',   em: '🐱', ar: 'تلات قطط' },
    { t: 'Sit down',     em: '🪑', ar: 'اقعد' },
    { t: 'Stand up',     em: '🧍', ar: 'اقف' },
    { t: 'Come here',    em: '👋', ar: 'تعالى هنا' },
    { t: 'Wash hands',   em: '🧼', ar: 'اغسل إيديك' },
    { t: 'Open book',    em: '📖', ar: 'افتح الكتاب' },
    { t: 'Happy face',   em: '😊', ar: 'وش مبسوط' },
    { t: 'My ball',      em: '⚽', ar: 'الكورة بتاعتي' }
  ]
};
