export interface Star {
  id: string
  x: number // 0-100 vw
  y: number // 0-100 vh
  size: 'small' | 'medium' | 'large' | 'deep'
  color: string
  glowColor: string
  title: string
  subtitle: string
  content: string
  quote: string
  resonance?: string   // attributed echo from a famous writer
  lock: 'open' | 'night' | 'patience' | 'return' | 'constellation' | 'deep'
  idleSeconds?: number
  pulseSpeed: number
}

export const stars: Star[] = [
  // ─── OPEN STARS ──────────────────────────────────────────────────────────────

  {
    id: 'art-fear',
    x: 22, y: 30,
    size: 'large',
    color: '#f5c518',
    glowColor: '#f5c51855',
    title: 'Who Am I Without Art?',
    subtitle: 'on the fear of going numb',
    content: `Not about losing art—
but losing the part of me that feels.

Who am I without art? Not empty—emptiness is clean.
This would be something worse. A life where everything still exists but nothing reaches me.

Music would just be noise, and that scares me—
because it means my feelings would have nowhere to hide, nowhere to soften.

The moon would become ordinary, just a thing in the sky,
not that quiet witness that holds my distance without judging it.

Nature would lose its silence,
or maybe I would lose the ability to hear it.

And that's the real fear—
not that the world changes, but that I do.

Because art is not what I go to.
It's what keeps me from becoming someone I don't recognize.

Without it, painting would be just colors, not a way of bleeding quietly.
Writing would be just words, not a place where truth escapes before it suffocates me.
Dance would be movement, not the only moment my mind loosens its grip on me.
Gardening would be routine, not proof that something unseen is still trying to grow.

Books would be stories, not borrowed lives that remind me I'm still alive.
Sports would be an effort, not the quiet argument against giving up.

And me?
I think I would still smile and still talk,
still move through days like nothing is missing.

But inside, something essential would go silent.
Not loudly. Not suddenly.
Just slowly enough that I might not even notice
when I stop feeling deeply,
when everything becomes… manageable.

And that's the darkest part.

Because art doesn't just give me meaning.
It protects me from becoming someone who no longer needs it.

And I don't know which version of me is more frightening—
the one who feels too much,
or the one who stops feeling at all.`,
    quote: 'Art is not what I go to. It\'s what keeps me from becoming someone I don\'t recognize.',
    resonance: 'Rilke wrote: "Perhaps all the dragons in our lives are princesses who are only waiting to see us act, just once, with beauty and courage." You wrote the same fear from the inside.',
    lock: 'open',
    pulseSpeed: 3,
  },

  {
    id: 'silence-earned',
    x: 68, y: 25,
    size: 'medium',
    color: '#a8c8e8',
    glowColor: '#a8c8e840',
    title: 'The Silence People Learn to Live With',
    subtitle: 'on slowly stopping',
    content: `There is a kind of silence that doesn't feel empty.
It feels earned.

Like something in you spoke too many times
and slowly stopped expecting to be heard.

I see it in people.
In the way they nod instead of explain.
In the way they stop correcting what was misunderstood.

Not because they don't care.
But because caring stopped changing anything.

So they begin to conserve themselves.

Small decisions.
Less reaching.
Less explaining.
Less expecting meaning to land where it is sent.

And slowly, something shifts.
Not sadness. Not peace.
Something quieter than both.

You don't become someone new.
You just become less loud about what changed.

And the world doesn't notice.
It still treats you like continuity.
As if nothing inside you has moved.

But you know it has.

And maybe growing up is not becoming anything at all.
Maybe it is learning how much of yourself will never be received,
and continuing anyway.`,
    quote: 'Maybe growing up is learning how much of yourself will never be received, and continuing anyway.',
    resonance: 'Kafka: "In the fight between you and the world, back the world." You chose a third option — go quiet, but stay.',
    lock: 'open',
    pulseSpeed: 5,
  },

  {
    id: 'moon-conversation',
    x: 45, y: 18,
    size: 'medium',
    color: '#e8d5b7',
    glowColor: '#e8d5b740',
    title: 'Quiet Argument with the Moon',
    subtitle: 'a 2am conversation',
    content: `She met the moon on a night when sleep refused to visit.
The city was quiet, but her thoughts were loud enough to wake every memory she tried to bury.

She stepped onto the balcony with a cup of coffee gone cold
and there it was—the moon, sitting casually in the sky like it had been waiting for her.

"You again," she whispered, half smiling.

The moon didn't answer,
but it followed her eyes as she replayed the same question she'd been asking for weeks:
how long does waiting last before it becomes something else?

A cloud tried to cover the moon, but it slipped out slowly, unbothered,
and in that small escape she read a message—
even I disappear sometimes, and people still trust I'll return.

She leaned on the railing and spoke to it quietly,
almost like a child confessing a secret.

Moon, I don't like this version of me.
I never thought I would grow into someone I barely recognize.
I thought I would be stronger, clearer, happier than this.
Sometimes even I don't understand what I've become
and it scares me how unfamiliar I feel to myself.

Minutes passed as the moon climbed higher
and her worries grew quieter,
like children finally tired of crying.

Before going back inside, she looked at it one last time
and made a silent deal—
if you can stay steady in a sky that never stops changing,
I can stay steady in a life that hasn't answered yet.

The moon kept glowing,
and for the first time in days, so did she.`,
    quote: 'If you can stay steady in a sky that never stops changing, I can stay steady in a life that hasn\'t answered yet.',
    resonance: 'Pablo Neruda once addressed the night sky like a confessor. You did the same — and the moon held its end of the bargain.',
    lock: 'open',
    pulseSpeed: 4,
  },

  {
    id: 'elegy',
    x: 78, y: 55,
    size: 'medium',
    color: '#c084a0',
    glowColor: '#c084a040',
    title: 'Elegy for the Living',
    subtitle: 'the ones who survive but never feel saved',
    content: `The world no longer kills with swords.

It teaches people to breathe
while quietly taking away every reason they learned to live.

And each night,
countless faces stand before mirrors
like witnesses to their own disappearance,
asking……

How strange it is to survive everything,
yet never once feel saved.`,
    quote: 'How strange it is to survive everything, yet never once feel saved.',
    resonance: 'Sylvia Plath wrote of surviving while drowning in plain sight. You said it in nine lines what she wrote in pages.',
    lock: 'open',
    pulseSpeed: 6,
  },

  {
    id: 'rain-unresolved',
    x: 35, y: 72,
    size: 'small',
    color: '#90b8d4',
    glowColor: '#90b8d430',
    title: 'It Rained Again Today',
    subtitle: 'on weather as memory',
    content: `It rained again today.
The sky did not arrive like weather—
more like something unresolved remembering itself.

Nothing announced its collapse. That was the detail that stayed.

The world continued in its practiced way—
as if continuity were still a shared agreement.

I stood there, where visibility began to blur its own edges.

Some disturbances do not enter the world.
They reveal it.

What we call weather is only a name given to what we cannot hold steady in language.

And then without warning, without preparation—
the air broke its silence
as though silence had never been intact at all.`,
    quote: 'Some disturbances do not enter the world. They reveal it.',
    lock: 'open',
    pulseSpeed: 7,
  },

  {
    id: 'madness',
    x: 14, y: 60,
    size: 'medium',
    color: '#b19cd9',
    glowColor: '#b19cd940',
    title: 'What Madness Whispers',
    subtitle: 'what the sane would never dare touch',
    content: `She told me once, with a voice that sounded like a door slowly closing,
madness is strange only to those who've never heard it breathing.

In her mind night was not an absence of light—
it was a presence, a sentient thing crawling across the walls,
trailing its cold fingers along her pulse.

She walked through memories that dripped like tar from the ceiling,
each drop whispering the truth the sane would never dare to touch.

Her thoughts moved in shadows—
not beside her, but inside her—
quiet as a knife in velvet,
patient as the moon waiting for someone to look up.`,
    quote: 'Madness is strange only to those who\'ve never heard it breathing.',
    resonance: 'Virginia Woolf described the same interior weather. You found its texture in the dark.',
    lock: 'open',
    pulseSpeed: 4,
  },

  {
    id: 'streetlight',
    x: 58, y: 78,
    size: 'medium',
    color: '#f0d080',
    glowColor: '#f0d08040',
    title: 'The Streetlight That Stayed On in Daylight',
    subtitle: 'on being present past your purpose',
    content: `There's a streetlight that stays on even when it doesn't need to.

I pass it every morning and every night.
In the dark it does its job — the expected thing,
the thing it was built for.

But in the daylight, when the world is already lit,
it stays on anyway.

I don't think it's broken.
I think it just didn't get the message that it was no longer necessary.

Or maybe it did get the message
and decided not to obey it.

There's something in that.

The world will tell you when you're no longer needed.
It does it quietly, the way light fades —
not dramatically, just gradually less required.

And most things comply.
They dim. They switch off. They wait for a darkness that makes them useful again.

But some things —
some people —
stay lit in the daylight too.

Not because anyone is watching.
Not because it makes sense.

Just because the light is still there,
and turning it off would be its own kind of death.

I don't know if that's brave or foolish.
Probably both.

But every morning I pass that streetlight
still burning in a sky that doesn't need it,
and I think: yes. Like that. Keep going like that.`,
    quote: 'The world will tell you when you\'re no longer needed. Some things stay lit anyway.',
    lock: 'open',
    pulseSpeed: 5,
  },

  {
    id: 'versions-die',
    x: 82, y: 38,
    size: 'medium',
    color: '#98d4b4',
    glowColor: '#98d4b440',
    title: 'Every Version of You Must Die',
    subtitle: 'on who we leave behind to grow',
    content: `I sometimes wonder where all the versions of us go.

The one who believed in certain things with embarrassing certainty.
The one who thought this particular heartbreak was the end of feeling.
The one who would have been horrified by who you became —
and the one who would have been proud.

They don't disappear exactly.
They just stop being the one steering.

There is grief in growth that nobody warns you about.
Not the grief of loss, but the grief of departure —
of leaving behind a self who didn't consent to the leaving.

She was there. She was real. She had her reasons.

And one day you looked up
and she was in the past tense.

Not because something broke her.
Because something grew past her.

I think that's what change actually feels like from the inside —
not transformation, which sounds clean and intentional,
but a slow realization that the old address no longer fits.

Every version of you must die.

Not because you failed them.
But because you had somewhere further to be.`,
    quote: 'There is grief in growth that nobody warns you about — not the grief of loss, but the grief of departure.',
    resonance: 'Rainer Maria Rilke: "I live my life in widening circles." You named the cost of each circle outward.',
    lock: 'open',
    pulseSpeed: 6,
  },

  {
    id: 'lift',
    x: 24, y: 82,
    size: 'small',
    color: '#d4a8c8',
    glowColor: '#d4a8c830',
    title: 'The Lift That Always Stops at the Same Floor',
    subtitle: 'on habits that outlive their reasons',
    content: `There's a lift in my building that always stops at the 3rd floor.
Even when no one presses it.

I noticed it one evening when I was coming home tired,
barely thinking — and the doors opened at 3
like an old habit that forgot to die.

I used to live on the 3rd floor.
Two years ago, before I moved up.

The building remembers.
Or maybe the mechanism does — some worn groove,
some small instruction nobody corrected when I left.

I think about that sometimes.

How many systems are still running on old instructions?
How many doors open at floors we no longer live on
because no one told the building we moved?

We carry that too — old floors inside us.
Reflexes that once protected us from something
that no longer exists.

Patterns that made sense once,
to a version of us in a smaller room,
with different walls.

The lift doesn't know I moved.
It just keeps stopping, offering,
waiting for someone who used to be there.

Maybe that's not a malfunction.
Maybe that's just what loyalty looks like
when it has no one left to report to.`,
    quote: 'How many doors open at floors we no longer live on because no one told the building we moved?',
    lock: 'open',
    pulseSpeed: 8,
  },

  {
    id: 'nothing-breaks',
    x: 55, y: 42,
    size: 'small',
    color: '#c8d4a8',
    glowColor: '#c8d4a830',
    title: 'I Think We Stop Noticing When Nothing Breaks',
    subtitle: 'on ordinary attention',
    content: `I think we stop noticing life when nothing is wrong.

The coffee is the right temperature.
The train arrived on time.
The person you love said goodnight.

All the small things that could have gone differently
went the usual way,
and so you don't see them.

Noticing requires contrast.
Pain makes everything visible.
Loss lights up every ordinary moment that came before it.

But what about before?

What about Tuesday afternoon when the light came through the window at an angle
that had a specific quality —
warm without being urgent,
present without asking anything —

and you were there for it
and you let it pass without remark?

I don't think this is ingratitude.
I think it's just the way attention works.
It scans for threat, not beauty.
It marks deviation, not the steady warmth.

But sometimes I wonder
what it would mean to notice before the loss.

To look at the ordinary Tuesday
and think: this is it.
This is the thing I will miss.

Not dramatically. Not with grief borrowed from the future.
Just quietly — the way the light falls on a good day
and asks nothing back.`,
    quote: 'What would it mean to notice before the loss — to look at ordinary Tuesday and think: this is it.',
    lock: 'open',
    pulseSpeed: 9,
  },

  {
    id: 'painting-words',
    x: 38, y: 48,
    size: 'medium',
    color: '#d4c0a8',
    glowColor: '#d4c0a840',
    title: 'Painting With Words',
    subtitle: 'on writing as the only honest wound',
    content: `I don't write to be understood.
I write because some things are too honest for conversation.

In conversation, you can see someone flinch
and learn to stop.
You learn which truths are welcome
and which ones change the air in a room.

Writing has no face to read.
It doesn't flinch.
It just holds whatever you put into it
without rearranging its expression.

That is why I write about paint
when I mean feeling.
Why I write about the moon
when I mean loneliness.
Why I write about houses
when I mean the self.

Because metaphor is not a decoration.
It's a door.

And sometimes the only way to say a true thing
is to say it sideways —
to sneak it past the part of you
that would soften it before it reached the page.

I am not trying to be poetic.
I am trying to be accurate.

And accuracy, for the things I feel most deeply,
requires a language that doesn't quite exist yet.

So I build it.
One word at a time.
One image at a time.
One small door opened sideways
onto something real.`,
    quote: 'Metaphor is not a decoration. It\'s a door. Sometimes the only way to say a true thing is to say it sideways.',
    resonance: 'Toni Morrison: "If you have some power, then your job is to empower somebody else." You chose a different power — to name what others feel but cannot say.',
    lock: 'open',
    pulseSpeed: 5,
  },

  {
    id: 'conserving',
    x: 72, y: 68,
    size: 'small',
    color: '#b8c8d8',
    glowColor: '#b8c8d830',
    title: 'Conserving the Self',
    subtitle: 'the small art of not disappearing',
    content: `There comes a point
where you stop explaining.

Not because you gave up on being understood.
But because you got tired of the effort of translation —
of finding words for things that live below words,
and watching them arrive as something else.

So you begin to conserve.

You keep more inside.
You answer questions at the surface
and let the deeper water stay still.

It isn't loneliness exactly.
It's more like — economy.
The way you stop arguing a point
not because you were wrong
but because the energy of the argument
costs more than the agreement was ever worth.

You learn which parts of you are portable —
which versions of yourself travel well in public —
and which ones need the specific conditions
of being alone, or trusted, or unhurried.

The world calls this maturity.
Sometimes it is.
Sometimes it's just a long education
in how much of you will fit
through the doors that are actually open.

And you learn to love the rooms you can enter
without leaving pieces of yourself at the threshold.`,
    quote: 'You learn to love the rooms you can enter without leaving pieces of yourself at the threshold.',
    lock: 'open',
    pulseSpeed: 6,
  },

  // ─── NEW STARS FROM MEDIUM ────────────────────────────────────────────────────

  {
    id: 'chair',
    x: 18, y: 45,
    size: 'medium',
    color: '#d4907a',
    glowColor: '#d4907a40',
    title: 'The Chair That Still Faces the Table',
    subtitle: 'on grief without a name',
    content: `There is a chair in my grandmother's kitchen
that still faces the table.

Nobody moved it after she died.

We moved other things — the plates to storage,
the spices to other hands,
the sarees to the ones who would wear them.

But the chair stayed.
Facing the table.
At the angle she always sat.
Like it is still waiting for her weight.

I think that's what grief actually looks like
when it stops being performative.

Not the crying, which is real but temporary.
Not the ceremonies, which are real but scheduled.

But the chair.

The thing nobody touched
because touching it would mean
acknowledging that the person who last touched it
is not coming back to touch it again.

We leave these things everywhere.

A mug with a small chip that was hers.
A bookmark stuck in the middle of a book she never finished.
A playlist still saved under her name on a phone that now belongs to someone else.

These are not accidents.
These are the places where we refuse to let the ending be final.

Where we say, quietly, through objects —
not yet.
Not this one.
This one we leave.`,
    quote: 'We leave these things everywhere — the small places where we refuse to let the ending be final.',
    resonance: 'Joan Didion wrote about the shoes by the door. You found the same refusal in a chair still facing a table.',
    lock: 'open',
    pulseSpeed: 5,
  },

  {
    id: 'house',
    x: 86, y: 72,
    size: 'medium',
    color: '#8898c8',
    glowColor: '#8898c840',
    title: 'The House Did Not Collapse That Night',
    subtitle: 'on slow collapses and the moment we notice',
    content: `The house did not collapse that night.

That was only the moment everyone finally saw it.

The walls had been shifting for years —
small degrees, barely visible,
the kind of thing you explain away
as the season, the soil, the ordinary movement of old things.

You learn not to look too directly at what worries you.

There were signs.
There are always signs.
The door that started sticking.
The window that let in a draft it didn't used to.
The ceiling in the corner where the paint had been lifting
slowly, patiently,
like a sentence building toward its conclusion.

We said: we'll fix it.
We said: it's not that serious.
We said: old houses do this.

And we went on living in it
because what else do you do in a house
that is still, technically, standing?

The collapse was not a surprise to the house.
Only to us.

Because we had been watching for catastrophe
when we should have been watching for drift.

This is how most things end —
not with the sound the movies give them
but with the quiet accumulation of a hundred small ignored things
finally becoming impossible to ignore.

Not a collapse.
A revelation.`,
    quote: 'We had been watching for catastrophe when we should have been watching for drift.',
    resonance: 'Chekhov: "Don\'t tell me the moon is shining; show me the glint of light on broken glass." You showed the lifted paint instead.',
    lock: 'open',
    pulseSpeed: 6,
  },

  // ─── LOCKED / SPECIAL STARS ──────────────────────────────────────────────────

  {
    id: 'persistence-june',
    x: 50, y: 62,
    size: 'medium',
    color: '#e8a87c',
    glowColor: '#e8a87c40',
    title: 'The Persistence of June',
    subtitle: 'the month that refuses to be ordinary',
    content: `June arrives like it always has somewhere better to be.

Not urgent — just already past you
before you've finished saying welcome.

There is something about June
that feels like a promise made under different circumstances.
Made when you were younger, brighter, less aware
of how specific time becomes when there isn't enough of it.

I think of all the Junes I have already used.
The ones where everything was about to start.
The ones where something had just ended
and June was the first month after,
the one where I had to learn to be new.

June doesn't hold sentiment.
It just keeps arriving.
The same slant of light.
The same quality of evening air
that makes you feel nostalgic for something
you haven't lost yet.

That's June's particular cruelty —
it is so beautiful that you begin mourning it
while you're still inside it.

You want to hold it still.
But June is not a month for holding still.

It moves through you
the way light moves through water —
bending, changing the look of the bottom,
making depth seem reachable
before the angle shifts
and you realize you were only seeing the surface.

I am still learning how to be inside June
without already grieving it.
I don't know if that's possible.

But I'm here.
And it is June.
And that is, for now, enough.`,
    quote: 'June is so beautiful that you begin mourning it while you\'re still inside it.',
    resonance: 'Keats spent his life writing toward beauty while knowing it would end. June is your version of that argument with time.',
    lock: 'constellation',
    pulseSpeed: 4,
  },

  {
    id: 'strength-star',
    x: 92, y: 20,
    size: 'medium',
    color: '#80c8b0',
    glowColor: '#80c8b040',
    title: 'What Quiet Strength Actually Looks Like',
    subtitle: 'not loudness, not silence — something else',
    content: `We talk about strength like it announces itself.

Like you'll know it when it arrives —
a shift in posture, a change in the voice,
some visible evidence that you are no longer breaking.

But real strength, I think,
is much quieter than that.

It looks like getting up on the day when getting up is all you have.
Not triumphantly. Not for anyone watching.
Just — up.
Feet on the floor.
That's the whole victory.

It looks like not explaining yourself
to people who have already decided.

It looks like going to a place that holds a memory
and standing in it
without letting the memory own the room.

It looks like choosing, again, to feel things
even after feeling things has cost you.

Strength is not the absence of breaking.
I've learned that.
Breaking is just information —
it tells you where the pressure was too much for too long.

Strength is what decides what to do
with what's been broken.

Not to pretend it isn't cracked.
But to hold the cracked thing up to the light
and find the line beautiful,
or useful,
or at least honest.

Strength is finishing the sentence
even when you're not sure where it ends.

Like this one.`,
    quote: 'Strength is not the absence of breaking. It\'s what decides what to do with what\'s been broken.',
    lock: 'return',
    pulseSpeed: 4,
  },

  {
    id: 'who-am-i',
    x: 30, y: 15,
    size: 'medium',
    color: '#f0c060',
    glowColor: '#f0c06040',
    title: 'An Imaginary Poet Writing Real Truths',
    subtitle: 'on living between the words',
    content: `I called myself an imaginary poet once
and meant it as a kind of armor.

If I am imaginary, then the things I feel
can be imaginary too —
manageable, contained,
something I invented rather than something that arrived.

But I've been writing long enough now
to know that's not how it works.

The poem finds the true thing.
That's its job — to locate what you've been circling
and name it before you can talk yourself out of it.

I don't write characters.
I write states.
The state of loving something that's already leaving.
The state of being in a room full of people and being somewhere else entirely.
The state of understanding something about yourself
too late to use the understanding.

These are not imaginary.
They are, if anything, the realest things I have.

So I keep the name — imaginary poet —
not as armor anymore
but as a small rebellion.

Because the imagination is where truth lives
when it has nowhere else to go.

Because I have never written a word I didn't mean
even when I wrote it inside a metaphor,
behind a different name,
in a language that required translation to arrive.

I am imaginary.
And every word is real.`,
    quote: 'The imagination is where truth lives when it has nowhere else to go.',
    lock: 'open',
    pulseSpeed: 5,
  },

  // ─── DEEP STAR — unlocks at 8 found ──────────────────────────────────────────

  {
    id: 'deep-center',
    x: 50, y: 47,
    size: 'deep',
    color: '#ffe8a0',
    glowColor: '#ffe8a060',
    title: 'Everything I\'ve Ever Written Lives Here',
    subtitle: 'the center of the universe',
    content: `If you've found your way here,
you've already spent time in the dark.

You've read the moon conversation
and the house that didn't collapse
and the silence that feels earned.

You've been to the streetlight burning in daylight
and the lift that stops at the wrong floor
and the chair that no one moved.

And I want to tell you something now
that I couldn't tell you at the beginning —

This is not a portfolio.
This is not a collection.

This is the inside of how I see.

Every star you found was a room in me —
a room I couldn't say out loud,
so I built a door and put a metaphor in front of it
and hoped someone patient enough to look
would find what was actually there.

You found it.

I wrote these things because I needed to know
I wasn't the only one who felt them.
The fear of going numb.
The moon at 2am.
The slow collapse no one names until it's over.

If any of it reached you —
if you read one line and thought:
yes, that. exactly that. I thought I was the only one —

then the writing did what writing is for.

You are not the only one.

We are all just stars trying to hold our light
in a sky that doesn't always need us.

But we stay lit anyway.
We stay lit anyway.`,
    quote: 'We are all just stars trying to hold our light in a sky that doesn\'t always need us. But we stay lit anyway.',
    lock: 'deep',
    pulseSpeed: 2,
  },
]