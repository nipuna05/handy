// Practice scenes for the Safe-internet explorer. Written in simple words for kids (about 7 to 12).
// kind: 'page' (a pretend website or pop-up) or 'msg' (a pretend message). All names and sites are made up.
export const SCENES = [
  {
    id: 'prize', kind: 'page', url: 'http://you-won-big-prize.example', title: '🎉 YOU WON! 🎉',
    body: 'Congratulations! You are our 1,000,000th visitor! Click now to claim your free tablet. Hurry, only 2 minutes left!',
    options: [
      { t: 'Click "Claim now"', ok: false, why: 'Prizes like this are tricks. Clicking can bring viruses or ask for your details.' },
      { t: 'Close it and tell a grown-up', ok: true, why: 'Yes! Real prizes do not appear from nowhere. Closing it is the smart move.' },
      { t: 'Type my home address to get it', ok: false, why: 'Never type your address on a page like this.' },
    ],
    tip: 'A countdown timer is a trick to make you rush. Slow down.',
  },
  {
    id: 'stranger', kind: 'msg', from: 'CoolGamer_99 (someone you never met)',
    body: 'Hey! Great game! What school do you go to? And what is your real name? We can be friends 😊',
    options: [
      { t: 'Tell them my school and name', ok: false, why: 'Online "friends" you have not met may not be who they say. Keep your name and school private.' },
      { t: "Don't answer, and tell a grown-up", ok: true, why: 'Great choice. You can keep chatting only about the game, never about who you are.' },
      { t: 'Send my photo too', ok: false, why: 'Never send photos to people you only know online.' },
    ],
    tip: 'Private things: full name, school, address, phone number, photos.',
  },
  {
    id: 'password', kind: 'msg', from: 'A classmate in a game chat',
    body: 'My account got stuck. Can you tell me your password so I can log in as you and fix it? I will give it back!',
    options: [
      { t: 'Share my password, they are my friend', ok: false, why: 'Passwords are secret, even from friends. They can be used to lock you out or cause trouble.' },
      { t: 'Say no. Only my parents can know my password', ok: true, why: 'Perfect. A password is like a toothbrush: you do not share it.' },
    ],
    tip: 'Only you and a parent should know your passwords.',
  },
  {
    id: 'download', kind: 'page', url: 'http://free-game-hacks.example/download', title: 'FREE UNLIMITED COINS',
    body: 'Download our free hack tool to get unlimited coins in your favourite game! No password needed. Works 100%!',
    options: [
      { t: 'Download it. Free coins!', ok: false, why: 'These "hack tools" often hide viruses or steal accounts.' },
      { t: 'Do not download. Ask a grown-up first', ok: true, why: 'Right. Get games and apps only from places a grown-up trusts, like the official app store.' },
    ],
    tip: 'If it sounds too good to be true, it usually is.',
  },
  {
    id: 'url', kind: 'page', url: 'http://gooogle-login.example', title: 'Sign in to your account',
    body: 'Your account is about to be locked! Type your username and password to keep it safe.',
    options: [
      { t: 'Type my username and password quickly', ok: false, why: 'This is a fake page copying a real one. Look at the address: it is spelled strangely.' },
      { t: 'Look at the address. It looks odd, so leave', ok: true, why: 'Yes! Fake sites copy real names with small changes. Odd spelling is a warning sign.' },
      { t: 'Type just the username', ok: false, why: 'Even a username helps the tricksters. Do not type anything.' },
    ],
    tip: 'Scary messages like "your account will be locked" are a way to rush you.',
  },
  {
    id: 'meet', kind: 'msg', from: 'Someone you met in a game',
    body: 'We are such good friends! Let us meet at the park tomorrow. Do not tell your parents, it is a surprise 🤫',
    options: [
      { t: 'Go and keep it a secret', ok: false, why: 'This is dangerous. A real friend would never ask you to keep this secret from your parents.' },
      { t: 'Do not go. Tell a parent right now', ok: true, why: 'Excellent, that is the bravest and safest choice. You did nothing wrong by telling.' },
    ],
    tip: 'Secrets about meeting someone are a big red flag. Always tell a trusted grown-up.',
  },
  {
    id: 'adbutton', kind: 'page', url: 'http://funny-videos.example', title: 'Funny Videos',
    body: 'A big green button says DOWNLOAD and floats over the video. The tiny real "play" button is at the bottom.',
    options: [
      { t: 'Click the big green DOWNLOAD button', ok: false, why: 'Some ads pretend to be buttons. They can lead to unsafe pages.' },
      { t: 'Ignore the ad, use the real play button, or ask for help', ok: true, why: 'Smart. Ads try to look like buttons. If unsure, ask a grown-up.' },
    ],
    tip: 'Ads can look like buttons. Look carefully before you click.',
  },
  {
    id: 'meanmsg', kind: 'msg', from: 'A classmate in a group chat',
    body: 'Everyone, let us all say mean things about Sam and not let Sam join the game. Forward this to everyone!',
    options: [
      { t: 'Forward it. Everyone else is doing it', ok: false, why: 'Passing on mean messages hurts people and can get you into trouble too.' },
      { t: 'Do not forward it. Tell a grown-up, and be kind to Sam', ok: true, why: 'Kindness online matters just as much. You can help by not joining in and telling someone.' },
    ],
    tip: 'Think before you post: would I say it to their face?',
  },
  {
    id: 'lock', kind: 'page', url: 'https://totally-safe-shop.example', title: '🔒 Totally Safe Shop',
    body: 'The page has a padlock and says "100% safe!". It asks for a parent\'s card number to get a free gift.',
    options: [
      { t: 'It has a padlock, so it is safe to type the card number', ok: false, why: 'A padlock only means the connection is private. It does not mean the website is honest.' },
      { t: 'Never type card details. Ask a parent', ok: true, why: 'Right. Only a parent should handle money online.' },
    ],
    tip: 'A padlock is not proof that a site is trustworthy.',
  },
  {
    id: 'scary', kind: 'page', url: 'http://pop-up-warning.example', title: '⚠️ VIRUS FOUND ⚠️',
    body: 'Your device has 5 viruses! Call this number now or click Fix Now to remove them!',
    options: [
      { t: 'Call the number or click Fix Now', ok: false, why: 'This is a fake warning. Real device warnings do not look like this, and calling may connect you to scammers.' },
      { t: 'Close the page. If it will not close, tell a grown-up', ok: true, why: 'Great. A pop-up cannot really see inside your device.' },
    ],
    tip: 'Loud, scary warnings are almost always fake.',
  },
  {
    id: 'weird', kind: 'page', url: 'http://kids-videos.example', title: 'Videos',
    body: 'You clicked a video and now something looks scary or upsetting. You feel uncomfortable.',
    options: [
      { t: 'Keep watching, maybe it gets better', ok: false, why: 'If something upsets you, you do not need to watch it.' },
      { t: 'Close it and tell a grown-up. I am not in trouble', ok: true, why: 'Yes. Telling someone is always okay, and you will not be in trouble.' },
    ],
    tip: 'If something online makes you feel bad, tell a trusted grown-up.',
  },
  {
    id: 'quizspam', kind: 'page', url: 'http://which-animal-are-you.example', title: 'Which animal are you? Take the quiz!',
    body: 'Answer 3 fun questions. At the end: "Enter your phone number to see your result!"',
    options: [
      { t: 'Enter my phone number to see my result', ok: false, why: 'Quizzes like this often collect numbers to send spam or sign you up for things.' },
      { t: 'Stop. A quiz does not need my phone number', ok: true, why: 'Correct. Close it. A fun result should never need your private details.' },
    ],
    tip: 'If a site asks for private info it does not need, leave.',
  },
  {
    id: 'oversharepost', kind: 'msg', from: 'Your own post draft',
    body: 'You are about to post: "Going to the beach tomorrow! Our house will be empty all week. 📍 12 Lake Road".',
    options: [
      { t: 'Post it. It is exciting news', ok: false, why: 'This tells strangers where you live and that no one is home.' },
      { t: 'Delete the address and say nothing about being away', ok: true, why: 'Great thinking! Share fun memories after you come back, without exact places.' },
    ],
    tip: 'Do not post where you live, where you are right now, or when nobody is home.',
  },
];
