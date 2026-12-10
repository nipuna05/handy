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
  {
    id: 'parcel', kind: 'msg', from: 'Unknown number',
    body: 'Your parcel is waiting! Pay a small fee of $1 at this link to get it delivered: http://parcel-fee.example',
    options: [
      { t: 'Tap the link and pay the fee', ok: false, why: 'Fake delivery messages are a very common trick. The link can steal card details.' },
      { t: 'Do not tap it. Show a grown-up', ok: true, why: 'Yes. If a parcel is really coming, a grown-up can check the real delivery company directly.' },
    ],
    tip: 'Never tap links in messages from numbers you do not know.',
  },
  {
    id: 'trade', kind: 'msg', from: 'Player_X in your game',
    body: 'Give me your best skin and I will give you back TWO! Trust me, it works. Send it first!',
    options: [
      { t: 'Send the skin first, double is a great deal', ok: false, why: 'This is a trading trick. Once you send it, you will never get anything back.' },
      { t: 'Say no. Only trade inside the game with people I know', ok: true, why: 'Smart. Real trades do not need you to send first, and a "double" offer is a warning sign.' },
    ],
    tip: 'If someone asks you to go first for a big reward, it is probably a trick.',
  },
  {
    id: 'notify', kind: 'page', url: 'http://prove-you-are-human.example', title: 'Click ALLOW to continue',
    body: 'To prove you are not a robot, click "Allow" on the box that pops up. The video will start right after.',
    options: [
      { t: 'Click Allow so the video starts', ok: false, why: 'Allow can let the site send you endless spam pop-ups. A real robot check never needs it.' },
      { t: 'Click Block, or close the page', ok: true, why: 'Great. Blocking is safe, and you do not need that video.' },
    ],
    tip: 'Allow only the permissions a site really needs.',
  },
  {
    id: 'giveaway', kind: 'page', url: 'http://mega-streamer-giveaway.example', title: 'FAMOUS STREAMER GIVEAWAY',
    body: 'We are giving away 100 gift cards! Type your email and your game password to enter. Winners today only!',
    options: [
      { t: 'Type my email and password to enter', ok: false, why: 'Real giveaways never ask for your password. This is a trick to steal your account.' },
      { t: 'Leave the page and tell a grown-up', ok: true, why: 'Correct. A password is never part of a prize entry.' },
    ],
    tip: 'No real company or streamer asks for your password. Ever.',
  },
  {
    id: 'update', kind: 'page', url: 'http://funny-clips.example/watch', title: 'Video player is out of date',
    body: 'To watch this video, download the new player update. Click the big button to install it now.',
    options: [
      { t: 'Download and install the update', ok: false, why: 'Fake update buttons install harmful programs. Real updates come from your device settings or app store.' },
      { t: 'Do not install it. Ask a grown-up', ok: true, why: 'Right. Websites should not ask you to install things just to watch a video.' },
    ],
    tip: 'Only update from your device settings or the official app store.',
  },
  {
    id: 'friendreq', kind: 'msg', from: 'Friend request from "Sunny_Girl_2012"',
    body: 'Hi! I do not think we have met but I like your profile. Please accept my request so we can chat!',
    options: [
      { t: 'Accept. More friends is better', ok: false, why: 'You do not know who is really behind a profile. Strangers should not be on your friends list.' },
      { t: 'Do not accept. Only add people I know in real life', ok: true, why: 'Great rule! Real friends are people you know, and a grown-up can help you check.' },
    ],
    tip: 'Online friends should be people you know in real life.',
  },
  {
    id: 'photoconsent', kind: 'msg', from: 'You, at a party',
    body: 'You took a funny photo of your friend who is making a silly face. You want to post it online for everyone to see.',
    options: [
      { t: 'Post it. It is funny', ok: false, why: 'Your friend might not like it shared. Everyone has the right to say yes or no about their photo.' },
      { t: 'Ask my friend first, and only post if they say yes', ok: true, why: 'Lovely. Asking first shows respect, and your friend will trust you more.' },
    ],
    tip: 'Ask before you share a photo of someone else.',
  },
  {
    id: 'iap', kind: 'page', url: 'http://shiny-gems-game.example', title: 'Buy 500 gems for $19.99',
    body: 'Your favourite game says: Buy gems now! A saved card is on the device. Tap BUY and they are yours.',
    options: [
      { t: 'Tap BUY. It is quick and the card is saved', ok: false, why: 'That spends real money. Only a parent should decide about buying things.' },
      { t: 'Do not tap. Ask a parent first', ok: true, why: 'Yes! Money decisions belong to a grown-up, even when buying is one tap away.' },
    ],
    tip: 'One tap can cost real money. Ask first.',
  },
  {
    id: 'permission', kind: 'page', url: 'http://simple-colouring-app.example', title: 'Colouring Fun wants to access:',
    body: 'This colouring app wants to use your camera, your contacts and your location before you can start.',
    options: [
      { t: 'Allow everything so it works', ok: false, why: 'A colouring app does not need your contacts or location. Giving them away is not safe.' },
      { t: 'Say no and ask a grown-up', ok: true, why: 'Good thinking. Apps should only get what they truly need.' },
    ],
    tip: 'Ask yourself: why would this app need that?',
  },
  {
    id: 'strongpass', kind: 'page', url: 'http://new-account.example', title: 'Choose a password',
    body: 'You are making a new account. Which password is the strongest?',
    options: [
      { t: 'mia2015 (my name and birth year)', ok: false, why: 'Names and birth years are easy to guess.' },
      { t: 'purple-turtle-jumps-high (a random silly phrase)', ok: true, why: 'Yes. A long phrase of unrelated words is easy for you to remember and very hard to guess.' },
      { t: '12345678', ok: false, why: 'This is one of the first passwords anyone tries.' },
    ],
    tip: 'Long and random beats short and clever.',
  },
  {
    id: 'logout', kind: 'page', url: 'http://library-computer.example', title: 'You finished your homework',
    body: 'You are on a shared computer at the library. Your email is still open and your friend is waiting to go.',
    options: [
      { t: 'Just walk away. Someone will close it', ok: false, why: 'The next person could read your messages or use your account.' },
      { t: 'Log out of everything and close the browser', ok: true, why: 'Perfect. Always log out on shared computers.' },
    ],
    tip: 'On a shared computer, always log out before you leave.',
  },
  {
    id: 'fakeage', kind: 'page', url: 'http://cool-chat-world.example', title: 'Join Cool Chat World',
    body: 'You must be 16 to join. You are 11. A pop-up says: just type a different birthday, no one will check!',
    options: [
      { t: 'Type a fake birthday to get in', ok: false, why: 'Age rules protect you from content and people meant for older users.' },
      { t: 'Do not join. Ask a parent about a kid-safe alternative', ok: true, why: 'Great choice. There are safe places made just for your age.' },
    ],
    tip: 'Age limits are there to keep you safe.',
  },
];
