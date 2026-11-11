import type { Language } from "../content/schema";

/**
 * Every word of interface text, in one place so it can be reviewed in one pass.
 *
 * `en` is required. `fil` is used for Filipino and falls back to English.
 * `taglish` is used for Taglish and falls back to English, because the Taglish
 * interface is English with a few Filipino phrases.
 *
 * The Filipino and Taglish strings were drafted by AI and need a native
 * speaker's review before any public use.
 */
interface Entry {
  en: string;
  fil?: string;
  taglish?: string;
}

const entries = {
  // shared
  "app.tagline": { en: "Know your rights. Learn by doing.", fil: "Alamin ang karapatan mo. Matuto sa paggawa." },
  "tag.aiGuide": { en: "AI guide", fil: "AI na gabay" },
  "tag.aiNotLawyer": { en: "AI, not a lawyer", fil: "AI, hindi abogado" },
  "tag.pending": { en: "Pending", fil: "Hinihintay pa" },
  "tag.pendingVerification": { en: "Pending verification", fil: "Bineberipika pa" },
  "a.back": { en: "Back", fil: "Bumalik" },
  "a.close": { en: "Close", fil: "Isara" },
  "a.continue": { en: "Continue", fil: "Magpatuloy" },
  "a.cancel": { en: "Cancel", fil: "Kanselahin" },
  "a.send": { en: "Send", fil: "Ipadala" },
  "a.tryAgain": { en: "Try again", fil: "Subukan ulit" },
  "a.readAloud": { en: "Read aloud", fil: "Basahin nang malakas" },
  "a.sayItSimply": { en: "Say it simply", fil: "Ipaliwanag nang mas simple" },
  "a.showOriginal": { en: "Show original", fil: "Ipakita ang orihinal" },
  "a.pause": { en: "Pause", fil: "I-pause" },
  "a.resume": { en: "Resume", fil: "Ituloy" },
  "a.stop": { en: "Stop", fil: "Ihinto" },
  "nav.main": { en: "Main", fil: "Pangunahin" },
  "nav.mode": { en: "Mode", fil: "Mode" },
  "nav.library": { en: "Library", fil: "Aklatan" },
  "nav.settings": { en: "Settings", fil: "Settings" },
  "lang.fil": { en: "Filipino" },
  "lang.en": { en: "English" },
  "lang.taglish": { en: "Taglish" },
  "sample.banner": {
    en: "Sample content for testing. Not a real law.",
    fil: "Sample na nilalaman para sa pagsubok. Hindi totoong batas.",
  },

  // review status
  "trust.aiDraft": { en: "AI draft, not yet checked", fil: "Burador ng AI, hindi pa nasusuri" },
  "trust.draft": { en: "Draft, not yet checked", fil: "Burador, hindi pa nasusuri" },
  "trust.checked": { en: "Checked by our team", fil: "Nasuri ng team" },
  "trust.lawyerPending": { en: "Lawyer review pending", fil: "Hindi pa nasusuri ng abogado" },
  "trust.lawyerReviewed": { en: "Reviewed by a lawyer", fil: "Nasuri ng abogado" },

  // first run
  "o1.cap": { en: "For Filipino students", fil: "Para sa mga estudyanteng Pilipino" },
  "o1.hello": {
    en: "Hello, apo! I'm Lolo, your AI guide.",
    fil: "Kumusta, apo! Ako si Lolo, ang AI na gabay mo.",
    taglish: "Kumusta, apo! Ako si Lolo, ang AI guide mo.",
  },
  "o1.start": { en: "Let's start", fil: "Tara, simulan natin", taglish: "Tara, let's start" },
  "o1.fine": {
    en: "No account. Free for students. Legal information, not legal advice.",
    fil: "Walang account. Libre para sa mga estudyante. Impormasyong legal ito, hindi payong legal.",
  },
  "o.step": { en: "Step {n} of 3", fil: "Hakbang {n} ng 3" },
  "o2.title": { en: "Meet Lolo", fil: "Kilalanin si Lolo" },
  "o2.sub": { en: "Your AI guide to everyday rights.", fil: "Ang AI na gabay mo sa mga karapatan sa araw-araw." },
  "o2.a.t": { en: "Explains in plain words", fil: "Nagpapaliwanag sa simpleng salita" },
  "o2.a.d": {
    en: "Filipino, English or Taglish, at your reading level.",
    fil: "Filipino, English o Taglish, ayon sa antas ng pagbasa mo.",
  },
  "o2.b.t": { en: "Shows the exact law", fil: "Ipinapakita ang eksaktong batas" },
  "o2.b.d": {
    en: "Every answer links to the source text it used.",
    fil: "May link ang bawat sagot sa tekstong pinagbatayan nito.",
  },
  "o2.c.t": { en: "Is an AI, not a lawyer", fil: "AI ito, hindi abogado" },
  "o2.c.d": {
    en: "Legal information, not legal advice. For serious problems, Lolo points you to people who can help.",
    fil: "Impormasyong legal, hindi payong legal. Sa seryosong problema, ituturo ka ni Lolo sa mga taong makatutulong.",
  },
  "o2.note": {
    en: "Prototype. Every law and lesson shows whether our team has checked it against the official text. Review by a Philippine lawyer is still pending.",
    fil: "Prototype. Makikita sa bawat batas at aralin kung nasuri na ito ng team laban sa opisyal na teksto. Hindi pa ito nasusuri ng abogadong Pilipino.",
  },
  "o3.title": { en: "Make it fit you", fil: "Iangkop sa iyo" },
  "o3.sub": { en: "Change these any time in Settings.", fil: "Mababago mo ito anumang oras sa Settings." },
  "o4.title": { en: "Your privacy", fil: "Ang privacy mo" },
  "o4.sub": {
    en: "LawLo is built so you don't have to say who you are.",
    fil: "Ginawa ang LawLo para hindi mo kailangang sabihin kung sino ka.",
  },
  "o4.a.t": { en: "No account.", fil: "Walang account." },
  "o4.a.d": {
    en: "We never ask for your name, school or ID.",
    fil: "Hindi namin hinihingi ang pangalan, paaralan o ID mo.",
  },
  "o4.b.t": { en: "Questions aren't saved.", fil: "Hindi sine-save ang mga tanong." },
  "o4.b.d": {
    en: "A conversation is gone when you close the app.",
    fil: "Nawawala ang usapan kapag isinara mo ang app.",
  },
  "o4.c.t": { en: "Voice becomes text first.", fil: "Ginagawang text muna ang boses." },
  "o4.c.d": {
    en: "A speech service turns it into text. LawLo doesn't keep the recording. You check the text before Lolo answers.",
    fil: "Isang speech service ang gumagawa nitong text. Hindi itinatago ng LawLo ang recording. Makikita mo muna ang text bago sumagot si Lolo.",
  },
  "o4.d.t": { en: "An AI service writes answers.", fil: "Isang AI service ang sumusulat ng sagot." },
  "o4.d.d": {
    en: "Leave out names, addresses and ID numbers.",
    fil: "Huwag isama ang mga pangalan, address at numero ng ID.",
  },
  "o4.notice": { en: "Read the full privacy notice", fil: "Basahin ang buong paunawa sa privacy" },
  "o4.ok": { en: "I understand", fil: "Naiintindihan ko" },

  // preferences
  "set.title": { en: "Settings" },
  "set.language": { en: "Language", fil: "Wika" },
  "set.readingLevel": { en: "Reading level", fil: "Antas ng pagbasa" },
  "set.hs": { en: "High school" },
  "set.college": { en: "College", fil: "Kolehiyo" },
  "set.familiarity": { en: "How much do you know about your rights?", fil: "Gaano mo na kilala ang mga karapatan mo?" },
  "set.fam.new": { en: "New to this", fil: "Bago pa" },
  "set.fam.some": { en: "A little", fil: "Kaunti" },
  "set.fam.familiar": { en: "Quite a bit", fil: "Marami na" },
  "set.fam.note": {
    en: "Only changes how Lolo explains. It never affects scores or answers.",
    fil: "Binabago lang nito kung paano magpaliwanag si Lolo. Hindi nito binabago ang iskor o sagot.",
  },
  "set.textSize": { en: "Text size", fil: "Laki ng titik" },
  "set.standard": { en: "Standard", fil: "Karaniwan" },
  "set.large": { en: "Large", fil: "Malaki" },
  "set.largest": { en: "Largest", fil: "Pinakamalaki" },
  "set.readAloud.t": { en: "Read aloud", fil: "Basahin nang malakas" },
  "set.readAloud.d": {
    en: "Lolo reads when you tap the speaker",
    fil: "Magbabasa si Lolo kapag pinindot mo ang speaker",
  },
  "set.readAloud.device": { en: "Uses the voice on your device", fil: "Gamit ang boses ng device mo" },
  "set.simpler.t": { en: "Explain it more simply", fil: "Ipaliwanag nang mas simple" },
  "set.simpler.d": {
    en: "Shorter sentences, everyday words",
    fil: "Mas maiikling pangungusap, pang-araw-araw na salita",
  },
  "set.save.t": { en: "Save my progress on this phone", fil: "I-save ang progress ko sa phone na ito" },
  "set.save.d": {
    en: "Only which lessons you finished. Keep off on a shared phone.",
    fil: "Kung aling aralin lang ang natapos mo. Huwag i-on sa phone na pinaghahatian.",
  },
  "set.clear": { en: "Clear my progress", fil: "Burahin ang progress ko" },
  "set.reset": { en: "Reset preferences", fil: "I-reset ang mga setting" },
  "set.about": { en: "About LawLo and privacy", fil: "Tungkol sa LawLo at privacy" },
  "clear.title": { en: "Clear your progress?", fil: "Burahin ang progress mo?" },
  "clear.d": {
    en: "This removes which lessons and practice you finished on this phone. Your language and text settings stay.",
    fil: "Aalisin nito ang tala ng mga aralin at practice na natapos mo sa phone na ito. Mananatili ang wika at laki ng titik.",
  },
  "clear.do": { en: "Clear progress", fil: "Burahin ang progress" },
  "clear.done": { en: "Progress cleared.", fil: "Nabura na ang progress." },
  "reset.title": { en: "Reset preferences?", fil: "I-reset ang mga setting?" },
  "reset.d": {
    en: "Language, reading level, text size and voice go back to how they started. Your progress stays.",
    fil: "Babalik sa simula ang wika, antas ng pagbasa, laki ng titik at boses. Mananatili ang progress mo.",
  },
  "reset.do": { en: "Reset", fil: "I-reset" },
  "reset.done": { en: "Preferences reset.", fil: "Na-reset na ang mga setting." },

  // ask
  "greet.morning": { en: "Good morning", fil: "Magandang umaga, apo", taglish: "Magandang umaga, apo" },
  "greet.noon": { en: "Good day", fil: "Magandang tanghali, apo", taglish: "Magandang tanghali, apo" },
  "greet.afternoon": { en: "Good afternoon", fil: "Magandang hapon, apo", taglish: "Magandang hapon, apo" },
  "greet.evening": { en: "Good evening", fil: "Magandang gabi, apo", taglish: "Magandang gabi, apo" },
  "ask.title": { en: "What happened?", fil: "Ano'ng nangyari?", taglish: "Ano'ng nangyari?" },
  "ask.sub": {
    en: "Tell Lolo what happened. He checks the facts, then shows you the law.",
    fil: "Ikuwento kay Lolo. Aalamin niya ang detalye, saka ipapakita ang batas.",
  },
  "ask.orb": { en: "Talk to Lolo", fil: "Kausapin si Lolo" },
  "ask.talk": { en: "Tap to talk", fil: "Pindutin para magsalita" },
  "ask.type": { en: "Type instead", fil: "Mag-type" },
  "ask.starters": { en: "Or start from a situation", fil: "O pumili ng sitwasyon" },
  "ask.empty.t": { en: "Lolo is still studying", fil: "Nag-aaral pa si Lolo" },
  "ask.empty.d": {
    en: "No checked sources are loaded yet, so Lolo can't answer questions. He will once the team has checked the first laws.",
    fil: "Wala pang nasuring batas na nakalagay, kaya hindi pa makasasagot si Lolo. Makasasagot siya kapag nasuri na ng team ang mga unang batas.",
  },
  "ask.off": {
    en: "Asking is switched off on this copy of LawLo. You can still read and practise.",
    fil: "Naka-off ang pagtatanong sa kopyang ito ng LawLo. Makababasa at makapagpa-practice ka pa rin.",
  },
  "ask.offline": {
    en: "You're offline. Asking Lolo needs internet.",
    fil: "Offline ka. Kailangan ng internet para magtanong kay Lolo.",
  },
  "ask.goLearn": { en: "Go to Learn", fil: "Pumunta sa Learn" },
  "mic.before.title": { en: "Before you speak", fil: "Bago ka magsalita" },
  "mic.before.a": {
    en: "A speech service turns your voice into text. LawLo doesn't keep the recording.",
    fil: "Isang speech service ang gagawa ng text mula sa boses mo. Hindi itinatago ng LawLo ang recording.",
  },
  "mic.before.b": {
    en: "You'll see the text and can fix it before Lolo answers.",
    fil: "Makikita mo ang text at maitatama mo ito bago sumagot si Lolo.",
  },
  "mic.before.c": {
    en: "Your browser will ask to use the microphone next.",
    fil: "Hihingi ng pahintulot ang browser mo na gamitin ang mikropono.",
  },
  "mic.before.on": { en: "Turn on the mic", fil: "I-on ang mic" },
  "rec.tag": { en: "Recording", fil: "Nagre-record" },
  "rec.hint": {
    en: "Tell Lolo what happened. Up to one minute.",
    fil: "Ikuwento kay Lolo ang nangyari. Hanggang isang minuto.",
  },
  "rec.stop": { en: "Tap to stop", fil: "Pindutin para huminto" },
  "stt.title": { en: "Turning your voice into text…", fil: "Ginagawang text ang boses mo…" },
  "stt.sub": { en: "LawLo doesn't keep the recording.", fil: "Hindi itinatago ng LawLo ang recording." },
  "stt.fail": {
    en: "Lolo couldn't turn that into text. Try again, or type instead.",
    fil: "Hindi nagawang text ni Lolo iyon. Subukan ulit, o mag-type na lang.",
  },
  "stt.empty": {
    en: "Lolo didn't hear any words. Try again closer to the mic, or type instead.",
    fil: "Walang narinig na salita si Lolo. Subukan ulit nang mas malapit sa mic, o mag-type na lang.",
  },
  "review.title": { en: "Is this right?", fil: "Tama ba ito?" },
  "review.sub": {
    en: "Fix anything Lolo misheard. He answers only after you tap Send.",
    fil: "Itama ang maling narinig ni Lolo. Sasagot lang siya kapag pinindot mo ang Ipadala.",
  },
  "review.tag": { en: "From your voice", fil: "Mula sa boses mo" },
  "review.again": { en: "Record again", fil: "Mag-record ulit" },
  "type.title": { en: "Type your question", fil: "I-type ang tanong mo" },
  "type.placeholder": { en: "Tell Lolo what happened", fil: "Ikuwento kay Lolo ang nangyari" },
  "type.micOff": {
    en: "The mic is off for LawLo. Type here, or allow the mic in your browser settings.",
    fil: "Naka-off ang mic para sa LawLo. Mag-type dito, o payagan ang mic sa settings ng browser mo.",
  },
  "type.noVoice": {
    en: "Voice isn't available right now. You can type instead.",
    fil: "Hindi magagamit ang boses ngayon. Puwede kang mag-type.",
  },
  "type.privacy": {
    en: "Leave out names, addresses and ID numbers.",
    fil: "Huwag isama ang mga pangalan, address at numero ng ID.",
  },
  "check.title": { en: "Lolo is checking…", fil: "Sinusuri ni Lolo…" },
  "check.line": {
    en: "Finding the rule that fits, from our sources",
    fil: "Hinahanap ang angkop na tuntunin mula sa aming mga pinagkunan",
  },
  "check.l1": { en: "Reading your question", fil: "Binabasa ang tanong mo" },
  "check.l2": { en: "Looking through the reviewed rules", fil: "Hinahanap sa mga sinuring tuntunin" },
  "check.l3": { en: "Matching the exact law text", fil: "Itinutugma sa eksaktong teksto ng batas" },
  "check.slow": { en: "Still working. Thanks for waiting.", fil: "Patuloy pa rin. Salamat sa paghihintay." },
  "leave.title": { en: "Leave this lesson?", fil: "Aalis ka na ba sa aralin?" },
  "leave.d": { en: "You can come back to it anytime.", fil: "Maaari kang bumalik anumang oras." },
  "leave.stay": { en: "Keep going", fil: "Ipagpatuloy" },
  "leave.go": { en: "Leave lesson", fil: "Umalis sa aralin" },
  "err.page.title": { en: "Something went wrong", fil: "May nagkamali" },
  "err.page.d": { en: "Lolo hit a snag. Your device is fine, and nothing was lost. Try again.", fil: "Nagkaproblema si Lolo. Ayos ang device mo at walang nawala. Subukan ulit." },
  "check.wait": { en: "This can take a few seconds.", fil: "Maaaring abutin ito ng ilang segundo." },
  "said.voice": { en: "You said", fil: "Sinabi mo" },
  "said.typed": { en: "You asked", fil: "Tanong mo" },
  "clarify.step": { en: "Question {n} of {m}", fil: "Tanong {n} ng {m}" },
  "clarify.soFar": { en: "So far", fil: "Sa ngayon" },
  "answer.title": { en: "Lolo's answer", fil: "Sagot ni Lolo" },
  "answer.using": { en: "Using", fil: "Batay sa" },
  "answer.change": { en: "Change these answers", fil: "Baguhin ang mga sagot na ito" },
  "answer.byAI": { en: "Worded by AI from our team's text", fil: "Isinulat ng AI mula sa teksto ng team" },
  "answer.byTeam": { en: "Written by our team · Not AI", fil: "Isinulat ng team · Hindi AI" },
  "answer.another": { en: "Ask another question", fil: "Magtanong ulit" },
  "stamp.yes": { en: "OO" },
  "stamp.yes.s": { en: "YES" },
  "stamp.no": { en: "HINDI" },
  "stamp.no.s": { en: "NO" },
  "stamp.depends": { en: "DEPENDE" },
  "stamp.depends.s": { en: "IT DEPENDS" },
  "stamp.right": { en: "TAMA!" },
  "stamp.right.s": { en: "CORRECT" },
  "tile.why": { en: "Why", fil: "Bakit" },
  "tile.law": { en: "Legal basis", fil: "Batayang legal" },
  "tile.law.d": { en: "{n} passages · exact text", fil: "{n} sipi · eksaktong teksto" },
  "tile.law.d1": { en: "1 passage · exact text", fil: "1 sipi · eksaktong teksto" },
  "tile.do": { en: "What you can do", fil: "Ang puwede mong gawin" },
  "tile.do.d": { en: "{n} steps", fil: "{n} hakbang" },
  "tile.do.d1": { en: "1 step", fil: "1 hakbang" },
  "tile.do.none": { en: "No steps for this one", fil: "Walang hakbang para dito" },
  "tile.more": { en: "Learn more", fil: "Alamin pa" },
  "tile.more.d": { en: "Practise it", fil: "Sanayin ito" },
  "simpler.tag": { en: "Simpler words by AI", fil: "Mas simpleng salita mula sa AI" },
  "simpler.failed": {
    en: "Lolo couldn't simplify this right now, so here is the original.",
    fil: "Hindi ito mapasimple ni Lolo ngayon, kaya narito ang orihinal.",
  },
  "simpler.working": { en: "Finding simpler words…", fil: "Naghahanap ng mas simpleng salita…" },
  "insufficient.title": { en: "I can't say yes or no yet.", fil: "Hindi ko pa masasabi kung oo o hindi." },
  "insufficient.missing": { en: "What I still need to know", fil: "Ang kailangan ko pang malaman" },
  "insufficient.check": { en: "What you can check", fil: "Ang puwede mong alamin" },
  "insufficient.again": { en: "Answer again", fil: "Sagutin ulit" },
  "insufficient.learn": { en: "Learn the rule", fil: "Aralin ang tuntunin" },
  "oos.title": { en: "That's outside what I cover right now.", fil: "Wala pa iyan sa saklaw ko ngayon." },
  "oos.sub": {
    en: "I only answer from the sources in the Library. I won't guess about the law.",
    fil: "Sumasagot lang ako mula sa mga batas na nasa Aklatan. Hindi ako manghuhula tungkol sa batas.",
  },
  "oos.canHelp": { en: "I can help with", fil: "Matutulungan kita sa" },
  "oos.person.t": { en: "Talk to a person", fil: "Makipag-usap sa tao" },
  "oos.person.d": {
    en: "Free legal help may be available from the Public Attorney's Office or a law school legal aid clinic.",
    fil: "Maaaring may libreng tulong legal mula sa Public Attorney's Office o sa legal aid clinic ng isang law school.",
  },
  "oos.else": { en: "Ask something else", fil: "Magtanong ng iba" },
  "safety.title": {
    en: "This is too important for an app alone.",
    fil: "Masyado itong mahalaga para sa app lang.",
  },
  "safety.pending": { en: "Hotlines pending verification", fil: "Bineberipika pa ang mga hotline" },
  "safety.private": {
    en: "You don't need to share any names. This conversation isn't saved.",
    fil: "Hindi mo kailangang magbanggit ng pangalan. Hindi sine-save ang usapang ito.",
  },
  "err.ai.title": { en: "Lolo can't answer right now", fil: "Hindi makasagot si Lolo ngayon" },
  "err.ai.d": {
    en: "The AI service isn't responding. Your question is still here, so you can try again.",
    fil: "Hindi tumutugon ang AI service. Narito pa ang tanong mo, kaya puwede mong subukan ulit.",
  },
  "err.practise": { en: "Practise while you wait", fil: "Mag-practice habang naghihintay" },
  "rate.title": { en: "Lolo needs a short break", fil: "Kailangan ni Lolo ng maikling pahinga" },
  "rate.d": {
    en: "Lots of students are asking right now. Try again when the timer ends.",
    fil: "Maraming estudyante ang nagtatanong ngayon. Subukan ulit pagkatapos ng timer.",
  },
  "discard.title": { en: "Leave this question?", fil: "Iiwan mo na ba ang tanong na ito?" },
  "discard.d": {
    en: "What you wrote will be cleared. LawLo doesn't save questions, so you can't get it back.",
    fil: "Mabubura ang isinulat mo. Hindi nagse-save ng tanong ang LawLo, kaya hindi na ito maibabalik.",
  },
  "discard.keep": { en: "Keep going", fil: "Ipagpatuloy" },
  "discard.go": { en: "Clear and leave", fil: "Burahin at umalis" },
  "new.title": { en: "Start a new question?", fil: "Magsimula ng bagong tanong?" },
  "new.d": {
    en: "This answer will be cleared. LawLo doesn't save chats, so you can't get it back.",
    fil: "Mabubura ang sagot na ito. Hindi nagse-save ng usapan ang LawLo, kaya hindi na ito maibabalik.",
  },
  "new.clear": { en: "Clear and start new", fil: "Burahin at magsimula ulit" },
  "new.keep": { en: "Keep this answer", fil: "Panatilihin ang sagot" },

  // learn
  "learn.hello": { en: "Let's go", fil: "Tara, apo", taglish: "Tara, apo" },
  "learn.title": { en: "Practise your rights", fil: "Sanayin ang mga karapatan mo" },
  "learn.back": { en: "Welcome back", fil: "Maligayang pagbabalik, apo", taglish: "Welcome back, apo" },
  "learn.backTitle": { en: "Pick up where you left off", fil: "Ituloy kung saan ka huminto" },
  "learn.startHere": { en: "Start here", fil: "Magsimula rito" },
  "learn.continue": { en: "Continue", fil: "Ituloy" },
  "learn.start": { en: "Start", fil: "Simulan" },
  "learn.keepGoing": { en: "Keep going", fil: "Ituloy" },
  "learn.again": { en: "Practise again", fil: "Sanayin ulit" },
  "learn.situations": { en: "{n} situations", fil: "{n} sitwasyon" },
  "learn.situation1": { en: "1 situation", fil: "1 sitwasyon" },
  "learn.topics": { en: "Topics", fil: "Mga paksa" },
  "learn.soon": { en: "Coming soon", fil: "Malapit na" },
  "learn.lessons": { en: "{n} lessons", fil: "{n} aralin" },
  "learn.lesson1": { en: "1 lesson", fil: "1 aralin" },
  "learn.doneOf": { en: "{a} of {b} done", fil: "{a} sa {b} tapos" },
  "learn.saved": { en: "Saved on this phone", fil: "Naka-save sa phone na ito" },
  "learn.empty.t": { en: "Lessons are on the way", fil: "Parating na ang mga aralin" },
  "learn.empty.d": {
    en: "The team is still checking the first lessons against the law. Nothing unchecked is shown here.",
    fil: "Sinusuri pa ng team ang mga unang aralin laban sa batas. Walang ipinapakitang hindi pa nasusuri.",
  },
  "learn.allDone": { en: "You finished every lesson here", fil: "Natapos mo na ang lahat ng aralin dito" },
  "topic.own": { en: "Have your own question?", fil: "May sarili kang tanong?" },
  "topic.switch": { en: "Switch to Ask", fil: "Lumipat sa Ask" },
  "topic.read": { en: "Read", fil: "Basahin" },
  "topic.practice": { en: "Practice", fil: "Practice" },
  "topic.questions": { en: "{n} questions", fil: "{n} tanong" },
  "topic.question1": { en: "1 question", fil: "1 tanong" },
  "topic.done": { en: "Done", fil: "Tapos" },
  "topic.inProgress": { en: "In progress", fil: "Ginagawa" },
  "topic.new": { en: "New", fil: "Bago" },
  "topic.soon.t": { en: "This topic is coming soon", fil: "Malapit na ang paksang ito" },
  "topic.soon.d": {
    en: "There are no checked lessons here yet.",
    fil: "Wala pang nasuring aralin dito.",
  },
  "lesson.of": { en: "{n} of {m}", fil: "{n} ng {m}" },
  "lesson.practise": { en: "Practise it", fil: "Sanayin ito" },
  "lesson.situation": { en: "The situation", fil: "Ang sitwasyon" },
  "lesson.tapFacts": { en: "Tap the facts that count", fil: "Pindutin ang mga detalyeng mahalaga" },
  "lesson.check": { en: "Check my answer", fil: "Suriin ang sagot ko" },
  "lesson.checking": { en: "Checking…", fil: "Sinusuri…" },
  "lesson.failed": {
    en: "Lolo couldn't check that. Look at your connection and try again.",
    fil: "Hindi iyon nasuri ni Lolo. Tingnan ang connection mo at subukan ulit.",
  },
  "fb.yours": { en: "Your answer", fil: "Sagot mo" },
  "fb.correct": { en: "Correct", fil: "Tama" },
  "fb.missed": { en: "You missed this", fil: "Hindi mo napili" },
  "fb.why": { en: "Why", fil: "Bakit" },
  "fb.whyNot": { en: "Why not the others", fil: "Bakit hindi ang iba" },
  "fb.whyNot.d": { en: "A note on each option", fil: "Paliwanag sa bawat pagpipilian" },
  "fb.next": { en: "Next situation", fil: "Susunod na sitwasyon" },
  "fb.finish": { en: "Finish", fil: "Tapusin" },
  "fb.looking": { en: "Looking at your answer…", fil: "Tinitingnan ang sagot mo…" },
  "fb.byAI": {
    en: "Explained by AI from our answer key",
    fil: "Ipinaliwanag ng AI mula sa aming answer key",
  },
  "fb.team": { en: "Our team's explanation", fil: "Paliwanag ng team" },
  "fb.notAI": { en: "Not AI", fil: "Hindi AI" },
  "fb.fallback": {
    en: "Lolo couldn't write a personal explanation right now, so here's the one our team wrote.",
    fil: "Hindi nakasulat si Lolo ng sariling paliwanag ngayon, kaya narito ang isinulat ng team.",
  },
  "fb.trySimilar": { en: "Try a similar one", fil: "Subukan ang katulad" },
  "fb.trySame": { en: "Try this one again", fil: "Subukan ulit ito" },
  "fb.skip": { en: "Skip", fil: "Laktawan" },
  "retry.cap": { en: "Same rule, new situation", fil: "Parehong tuntunin, bagong sitwasyon" },
  "retry.capSame": { en: "Same situation, one more try", fil: "Parehong sitwasyon, isa pang subok" },
  "retry.tag": { en: "Similar situation", fil: "Katulad na sitwasyon" },
  "done.title": { en: "Practice done!", fil: "Tapos ang practice!" },
  "done.first": { en: "Correct", fil: "Tama" },
  "done.retry": { en: "Correct on retry", fil: "Tama sa ulit" },
  "done.seen": { en: "Reviewed", fil: "Nabalikan" },
  "done.save.t": { en: "Save progress on this phone?", fil: "I-save ang progress sa phone na ito?" },
  "done.save.off": {
    en: "Off. Turn on to pick up where you left off.",
    fil: "Naka-off. I-on para maituloy mo kung saan ka huminto.",
  },
  "done.save.on": { en: "On. Only which lessons you finished.", fil: "Naka-on. Kung aling aralin lang ang natapos mo." },
  "done.ask": { en: "Ask Lolo", fil: "Tanungin si Lolo" },
  "done.more": { en: "More practice", fil: "Mag-practice pa" },
  "voice.none": {
    en: "This phone has no {lang} voice, so read aloud is off for now. You can keep reading on screen.",
    fil: "Walang boses na {lang} ang phone na ito, kaya naka-off muna ang pagbasa nang malakas. Puwede kang magbasa sa screen.",
  },
  "voice.unsupported": {
    en: "This browser can't read aloud. You can keep reading on screen.",
    fil: "Hindi makapagbasa nang malakas ang browser na ito. Puwede kang magbasa sa screen.",
  },
  "voice.reading": { en: "Reading aloud", fil: "Binabasa nang malakas" },

  // library
  "lib.title": { en: "Library", fil: "Aklatan" },
  "lib.laws": { en: "Laws", fil: "Mga batas" },
  "lib.lessons": { en: "Lessons", fil: "Mga aralin" },
  "lib.search": { en: "Search laws and sections", fil: "Maghanap ng batas at seksyon" },
  "lib.note.draft": {
    en: "Some of these are drafts our team has not yet checked against the official text. Each one shows its status.",
    fil: "May mga burador dito na hindi pa nasusuri ng team laban sa opisyal na teksto. Makikita ang status ng bawat isa.",
  },
  "lib.note.checked": {
    en: "Checked by our team against the official text. Review by a Philippine lawyer is still pending.",
    fil: "Nasuri ng team laban sa opisyal na teksto. Hindi pa nasusuri ng abogadong Pilipino.",
  },
  "lib.empty.t": { en: "No laws here yet", fil: "Wala pang batas dito" },
  "lib.empty.d": {
    en: "Laws appear here once the team has checked them against the official text.",
    fil: "Lalabas dito ang mga batas kapag nasuri na ng team laban sa opisyal na teksto.",
  },
  "lib.none.t": { en: "No laws match “{q}”", fil: "Walang batas na tumugma sa “{q}”" },
  "lib.none.d": { en: "LawLo covers: {topics}.", fil: "Saklaw ng LawLo: {topics}." },
  "lib.clear": { en: "Clear search", fil: "Burahin ang hinahanap" },
  "lib.passages": { en: "{n} passages", fil: "{n} sipi" },
  "lib.passage1": { en: "1 passage", fil: "1 sipi" },
  "law.usedIn": { en: "Used in", fil: "Ginagamit sa" },
  "law.open": { en: "Open the official source", fil: "Buksan ang opisyal na pinagkunan" },
  "law.exact": { en: "Exact text from the source", fil: "Eksaktong teksto mula sa pinagkunan" },
  "law.copied": { en: "Copied from the source", fil: "Kinopya mula sa pinagkunan" },
  "law.checked": { en: "Checked by our team", fil: "Nasuri ng team" },
  "law.lawyer": { en: "Reviewed by a lawyer", fil: "Nasuri ng abogado" },
  "law.yes": { en: "Yes", fil: "Oo" },

  // about
  "about.proto": { en: "Prototype · made by a student team", fil: "Prototype · gawa ng isang team ng estudyante" },
  "about.is.t": { en: "What LawLo is", fil: "Ano ang LawLo" },
  "about.is.d": {
    en: "A free app about everyday rights for Filipino students. Lolo is an AI guide that explains legal sources in plain words and shows the exact text.",
    fil: "Libreng app tungkol sa mga karapatan sa araw-araw para sa mga estudyanteng Pilipino. Si Lolo ay AI na gabay na nagpapaliwanag ng batas sa simpleng salita at nagpapakita ng eksaktong teksto.",
  },
  "about.isnt.t": { en: "What LawLo isn't", fil: "Ano ang hindi LawLo" },
  "about.isnt.d": {
    en: "A lawyer or a legal service. Lolo gives legal information, not legal advice, and can be wrong. Check the source and ask a person for serious problems.",
    fil: "Hindi ito abogado o serbisyong legal. Impormasyong legal ang ibinibigay ni Lolo, hindi payong legal, at maaari siyang magkamali. Tingnan ang pinagkunan at magtanong sa tao kapag seryoso ang problema.",
  },
  "about.ai.t": { en: "How the AI is used", fil: "Paano ginagamit ang AI" },
  "about.ai.d": {
    en: "The AI picks which prepared rule fits your question and rewords explanations our team wrote. It does not decide the answer or your score. Those come from prepared rules and answer keys.",
    fil: "Pinipili ng AI kung aling nakahandang tuntunin ang angkop sa tanong mo at inuulit nito sa ibang salita ang paliwanag ng team. Hindi ito ang nagpapasya ng sagot o ng score mo. Galing ang mga iyon sa nakahandang tuntunin at answer key.",
  },
  "about.data.t": { en: "Your data", fil: "Ang data mo" },
  "about.data.d": {
    en: "No accounts. Your questions and voice go to an AI service and a speech service to make an answer. LawLo itself does not save them. Progress stays on this phone, and only if you turn it on.",
    fil: "Walang account. Ipinapadala ang tanong at boses mo sa isang AI service at speech service para makagawa ng sagot. Hindi ito sine-save ng LawLo. Nananatili sa phone na ito ang progress, at kung i-on mo lang.",
  },
  "about.note": {
    en: "Every law and lesson shows its review status. Review by a qualified Philippine lawyer is planned before any public pilot.",
    fil: "Makikita ang review status ng bawat batas at aralin. Nakaplano ang pagsusuri ng kwalipikadong abogadong Pilipino bago ang anumang pampublikong pilot.",
  },
  "about.version": { en: "Content version {v}", fil: "Bersyon ng nilalaman {v}" },

  // not found
  "nf.title": { en: "Lolo can't find that page", fil: "Hindi mahanap ni Lolo ang page na iyan" },
  "nf.d": { en: "It may have moved or been updated.", fil: "Maaaring nalipat o na-update ito." },
  "nf.ask": { en: "Go to Ask", fil: "Pumunta sa Ask" },
  "nf.learn": { en: "Go to Learn", fil: "Pumunta sa Learn" },
} satisfies Record<string, Entry>;

export type StringKey = keyof typeof entries;

export type Translate = (key: StringKey, vars?: Record<string, string | number>) => string;

export function translator(language: Language): Translate {
  return (key, vars) => {
    const entry: Entry = entries[key];
    let text = (language === "en" ? undefined : entry[language]) ?? entry.en;
    for (const [name, value] of Object.entries(vars ?? {})) text = text.replaceAll(`{${name}}`, String(value));
    return text;
  };
}
