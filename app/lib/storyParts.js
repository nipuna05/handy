// Hand-written story pieces. Placeholders: {name} the child's hero name, {hero} the hero type,
// {helper} a friendly helper, {place} the setting name. Everything is gentle and sleep-friendly.

export const HEROES = {
  bunny:  { icon: '🐰', label: 'a little bunny', defName: 'Clover',  noun: 'bunny',  trait: '{name} was a little bunny with the softest ears and a very big heart.' },
  dragon: { icon: '🐲', label: 'a tiny dragon', defName: 'Ember',   noun: 'dragon', trait: '{name} was a tiny dragon who only breathed warm, glowing sparkles, never fire.' },
  robot:  { icon: '🤖', label: 'a kind robot', defName: 'Bolt',    noun: 'robot',  trait: '{name} was a kind little robot who hummed a gentle tune whenever they were happy.' },
  unicorn:{ icon: '🦄', label: 'a gentle unicorn', defName: 'Stardust', noun: 'unicorn', trait: '{name} was a gentle little unicorn with a shimmering mane and a horn that glowed softly, like a tiny moon.' },
  kitten: { icon: '🐱', label: 'a curious kitten', defName: 'Mittens', noun: 'kitten', trait: '{name} was a curious little kitten with velvet paws and a tail that curled like a question mark.' },
  cub:    { icon: '🐻', label: 'a cuddly bear cub', defName: 'Honey', noun: 'bear cub', trait: '{name} was a cuddly little bear cub with a round tummy, soft brown fur and the warmest hugs in the world.' },
  pup:    { icon: '🐶', label: 'a playful pup', defName: 'Zippy', noun: 'pup', trait: '{name} was a playful little pup with a swishy tail, floppy ears and a big imagination, always ready to turn anything into a game.' },
  bigdog: { icon: '🐕', label: 'a friendly big dog', defName: 'Barnaby', noun: 'dog', trait: '{name} was a big, gentle, friendly dog who loved helping little ones, and handed out a shiny sticker for every kind thing they did.' },
  pig:    { icon: '🐷', label: 'a cheerful little pig', defName: 'Rosie', noun: 'pig', trait: '{name} was a cheerful little pig with a curly tail, who loved splashing in puddles and giggling with friends.' },
  fox:    { icon: '🦊', label: 'a clever fox', defName: 'Rusty',    noun: 'fox',    trait: '{name} was a clever little fox with a fluffy tail and bright, curious eyes.' },
  star:   { icon: '⭐', label: 'a young star', defName: 'Twinkle',    noun: 'star',   trait: '{name} was a young star who shone a soft, silver light wherever they went.' },
};

export const PLACES = {
  forest: {
    icon: '🌲', label: 'the sleepy forest',
    open: 'Once upon a time, in a quiet forest where the trees whispered and the fireflies glowed like tiny lanterns, there lived {name} the {hero}.',
    helpers: ['a wise old owl', 'a sleepy hedgehog', 'a gentle deer'],
    sleep: 'The forest grew quiet. The leaves rustled a soft lullaby, and the fireflies blinked slower and slower, like they were nodding off too.',
  },
  ocean: {
    icon: '🌊', label: 'the calm ocean',
    open: 'Once upon a time, deep in a calm blue ocean where the waves rocked like a cradle, there lived {name} the {hero}.',
    helpers: ['a friendly turtle', 'a dreamy seahorse', 'a kind old whale'],
    sleep: 'The ocean hummed a slow, soft song. The waves rocked back and forth, back and forth, and the little bubbles floated up like sleepy thoughts.',
  },
  moon: {
    icon: '🌙', label: 'the moon',
    open: 'Once upon a time, on the silvery moon where everything glowed gently and gravity made every step a floaty hop, there lived {name} the {hero}.',
    helpers: ['a moon rabbit', 'a smiling comet', 'a sleepy little planet'],
    sleep: 'The moon shone softly over everything. The stars twinkled slower and slower, and the whole sky felt warm and calm.',
  },
  castle: {
    icon: '🏰', label: 'the cosy castle',
    open: 'Once upon a time, in a cosy castle on a hill, where the windows glowed golden and the corridors smelled of warm bread, there lived {name} the {hero}.',
    helpers: ['a cheerful baker', 'a gentle giant', 'a tiny castle cat'],
    sleep: 'The castle was quiet now. The candles flickered low, the old stone walls felt warm, and every room was full of the soft sound of sleeping.',
  },
  cloud: {
    icon: '☁️', label: 'cloud town',
    open: 'Once upon a time, high above the world in a town made of soft, fluffy clouds, there lived {name} the {hero}.',
    helpers: ['a rainbow sprite', 'a friendly breeze', 'a sleepy sun'],
    sleep: 'The clouds drifted slowly across the sky. They were as soft as pillows, and they gently carried everyone off towards dreamland.',
  },
  garden: {
    icon: '🌻', label: 'the secret garden',
    open: 'Once upon a time, in a hidden garden where the flowers closed their petals each evening and the bees hummed sleepy songs, there lived {name} the {hero}.',
    helpers: ['a gentle ladybird', 'a wise old snail', 'a friendly butterfly'],
    sleep: 'The garden settled down for the night. The flowers folded their petals like tiny blankets, the moon watered the leaves with silver light, and everything was calm and still.',
  },
  mountain: {
    icon: '🏔️', label: 'the snowy mountain',
    open: 'Once upon a time, high on a snowy mountain where the snowflakes fell like soft feathers and a little cabin glowed warm and golden, there lived {name} the {hero}.',
    helpers: ['a friendly snow owl', 'a woolly yak', 'a cosy mountain goat'],
    sleep: 'Outside, the snow fell softly, covering the mountain in a thick white blanket. Inside, the fire crackled low, and everything felt safe and warm.',
  },
  space: {
    icon: '🚀', label: 'a little spaceship',
    open: 'Once upon a time, in a cosy little spaceship drifting slowly among the stars, where the windows showed swirls of purple and gold, there lived {name} the {hero}.',
    helpers: ['a glowing comet', 'a shy little satellite', 'a kind space whale'],
    sleep: 'The spaceship drifted slowly through the quiet sky. The stars blinked like sleepy eyes, and the whole universe seemed to hum a gentle lullaby.',
  },
};

export const THEMES = {
  kindness: {
    icon: '💛', label: 'Kindness',
    wish: '{name} loved making others smile.',
    problem: 'One evening, {name} met {helper} who looked sad. Their favourite little lantern had gone out, and the way home was dark.',
    solve: '{name} thought for a moment and then said, "We can walk together, and I will share my light." So they did. Step by step, the light from {name} lit the whole path, and soon they were home. Their new friend smiled the biggest smile and said, "Thank you. You made my night bright."',
    lesson: 'And {name} learned that sharing a little light makes the whole world brighter.',
  },
  courage: {
    icon: '🦁', label: 'Courage',
    wish: '{name} wanted to be brave, but sometimes felt a little bit scared of the dark.',
    problem: 'One evening, {helper} asked {name} for help. A small lost baby cloud, no bigger than a pillow, needed to be led back home, and the path went through the dark.',
    solve: '{name} took a slow, deep breath. In. And out. "Being brave does not mean you are not scared," {name} whispered. "It means you try anyway." And with that, {name} took the first small step. Then another. Soon the dark did not feel so big, and the little cloud was safely home.',
    lesson: 'And {name} learned that being brave means taking one small step, even when you feel a bit scared.',
  },
  sharing: {
    icon: '🍪', label: 'Sharing',
    wish: '{name} had one very special treat, a warm, golden cookie, saved for bedtime.',
    problem: 'Just as {name} was about to take the first bite, {helper} came by with a rumbling tummy and no supper at all.',
    solve: '{name} looked at the cookie. It was the only one. Then {name} broke it carefully in two, and gave the bigger half to {helper}. "Sharing makes it taste even better," said {name}. And it truly did. Two friends, one cookie, and both tummies full of happy warmth.',
    lesson: 'And {name} learned that when you share, there is always enough happiness for everyone.',
  },
  sleepy: {
    icon: '😴', label: 'Getting sleepy',
    wish: '{name} had had a very long and busy day, and was feeling more and more sleepy.',
    problem: 'But {name} could not quite fall asleep. So {helper} came to help, and showed {name} the secret of sleepy breathing.',
    solve: '"Breathe in slowly, like smelling a flower," said {helper}. "Now breathe out slowly, like blowing out a candle." {name} tried it. In, like a flower. Out, like a candle. In, and out. Each breath made {name} feel heavier and softer, like melting into a warm bed.',
    lesson: 'And {name} learned that slow, gentle breaths are the best way to say goodnight to the day.',
  },
  friendship: {
    icon: '🤝', label: 'Friendship',
    wish: '{name} was looking for a new friend to share adventures with.',
    problem: 'One evening, {name} noticed {helper} sitting all alone, looking a little shy.',
    solve: '{name} took a deep breath and said, "Hello! Would you like to play?" The new friend smiled shyly and said, "Yes, please." They took turns, laughed at the same silly things, and soon it felt as if they had been friends forever.',
    lesson: 'And {name} learned that all it takes to make a friend is a kind hello.',
  },
  patience: {
    icon: '⏳', label: 'Trying again',
    wish: '{name} wanted to build a tower of tiny stones, but it kept tumbling down.',
    problem: 'Just as {name} was about to give up, {helper} wandered by and watched quietly.',
    solve: '"Try again, gently," said {helper}. "Every builder falls a few times." {name} took a breath, picked up one stone, and placed it very carefully. Then another. Slowly, slowly, the tower rose higher, and this time it stood.',
    lesson: 'And {name} learned that good things take time, and that trying again is how we grow.',
  },
};

export const LENGTHS = {
  short: { label: 'Short (3 min)', paras: ['open', 'wish', 'problem', 'solve', 'sleep', 'end'] },
  long:  { label: 'Longer (5 min)', paras: ['open', 'wish', 'walk', 'problem', 'solve', 'lesson', 'sleep', 'end'] },
};

export const WALKS = [
  'One evening, as the sky turned pink and then purple, {name} went for a slow, gentle walk. Everything felt peaceful. {name} listened to the quiet sounds all around, a soft whisper here, a faint hum there.',
  'As the day grew dim, {name} set off on a little adventure, taking slow, happy steps. The air smelled sweet and cool, and every sound was soft, as if the whole world were speaking in whispers.',
];

export const ENDINGS = [
  'And so, with a full heart and heavy eyelids, {name} the {hero} curled up, snug and warm. The night wrapped around like a blanket. {name} yawned a great big yawn, closed those sleepy eyes, and drifted off into the sweetest dreams.\n\nGoodnight, {name}. Sleep tight. The end. 🌙',
  'And so, {name} the {hero} snuggled down, safe and cosy. The night was calm, and the world was kind. One last little yawn, and {name} was fast asleep, dreaming of tomorrow\'s adventures.\n\nGoodnight, {name}. Sweet dreams. The end. ⭐',
];
