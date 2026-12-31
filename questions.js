// The questions. Edit freely: the game reads whatever is here.
// Each one finishes the sentence "Keep your hand up if you've ever…". At the end the game
// reads them back to the winner as "You have…", so every line has to work both ways.
// 1: most people have. 2: about half. 3: not many, or not many admit it.
// A line that starts with * is naughty, and "Keep it clean" leaves it out.
const QUESTIONS = {
1: `
missed a train, a bus or a flight
fallen asleep in front of a film you chose yourself
sent a message to the wrong person
pretended to know who someone was for a whole conversation
waved back at someone who wasn’t waving at you
said “I’m five minutes away” from your own sofa
laughed at a joke you didn’t understand
googled yourself
eaten something that had been on the floor
blamed the traffic when there was no traffic
re-gifted a present
pushed a door that clearly said pull
hidden from someone you knew in a supermarket
pretended to be on the phone to avoid talking to someone
gone to the wrong address and only noticed at the door
forgotten someone’s name seconds after hearing it
cried at an advert
worn the same thing three days running
lied about having read a book
said you loved a present you hated
eaten the last one and kept quiet
been locked out of your own home
looked for your phone while you were holding it
walked into a glass door
told someone you never got their message
set an alarm and slept straight through it
said “you too” when it made no sense at all
bought clothes that still have the label on
burnt something so badly you had to order in
talked to a pet as if it might answer
accepted terms and conditions without reading a word
laughed at the worst possible moment
got lost with the map open in your hand
rehearsed an argument in the shower
cancelled plans and felt nothing but joy
dropped your phone in water
sung the wrong words with total confidence
turned the music down so you could see better
stolen a chip off someone else’s plate
ignored a call and texted “sorry, just missed you”
`,
2: `
fallen asleep at the cinema or the theatre
cut your own hair and regretted it
been to a wedding where you didn’t know the couple
walked out of a restaurant because of the prices
lied to get out of a wedding, a birthday or a christening
sent a message about someone to that same person
broken something in someone’s house and said nothing
been on television, even for a second
called a teacher or a boss “mum” or “dad”
turned up to a party on the wrong day
left a party without saying goodbye to anyone
lied about your age
got on the wrong train or bus and stayed on out of pride
faked being ill to get a day off
been sent out of a classroom
eaten a whole cake by yourself
stalked an ex online and liked something by accident
fallen over in front of a crowd
taken something from a hotel that wasn’t the shampoo
split your trousers in public
had a haircut so bad you wore a hat for weeks
got stuck in a lift
called in a favour you’re still a bit ashamed of
slept in an airport
pretended to like a partner’s cooking for months
sneaked your own food or drink into somewhere you shouldn’t
been stung, bitten or chased by an animal
gone back to bed after telling everyone you were up
performed on a stage in front of strangers
pretended not to be at home when the doorbell rang
eaten food out of a bin, even if it was right on top
read a message on someone else’s phone
told a child a complete lie to win an argument
got a nickname you’ve never told your partner about
clapped at the wrong moment in a concert
injured yourself doing something nobody would call a sport
been asked to leave a bar, a shop or a library
left a voicemail or a voice note you’d pay to delete
*kissed someone whose name you didn’t know
*kissed someone in this room you didn’t arrive with
*been walked in on
*swum naked
*had a hangover that lasted two days
*been sick somewhere you really shouldn’t have
*sent a flirty message to the wrong person
*made an excuse to escape halfway through a date
*been on a date with someone just for the free dinner
*fancied a friend’s brother, sister, mum or dad
`,
3: `
been in a newspaper
ridden in a police car
missed your own birthday party, or slept through it
gone on holiday with someone and come home without speaking
been mistaken for someone famous
quit a job on the spot
met someone famous and said something stupid
been on stage in costume as an animal
gone to an airport on the wrong day, or to the wrong airport
fainted in public
been rescued by professionals
got a tattoo you regret
been to a fancy dress party where nobody else dressed up
won a prize you didn’t deserve
crashed a wedding or a party you weren’t invited to
pretended to speak a language and been found out
been banned from somewhere
set fire to something by accident
used a false name with a stranger for a whole evening
hidden in a cupboard, under a bed or behind a curtain as an adult
hitchhiked
flooded a kitchen or a bathroom
changed countries, jobs or hair because of a break-up
been thrown out of a taxi
been kissed or proposed to by a complete stranger
eaten an insect on purpose
broken a bone in a really stupid way
driven or cycled into something that wasn’t moving
been caught talking about someone who was right behind you
spent the night somewhere because you couldn’t find the way out
lied in a job interview and got the job
shaved off something you couldn’t put back
had to climb in through your own window
cried in front of your boss
woken up in a town you didn’t mean to be in
*had a fling on holiday and never learned their surname
*been to a nudist beach and joined in
*got back together with an ex you’d sworn to block
*kissed two people on the same night
*had to leave somewhere without your underwear
*faked it, and deserved an award
*been caught in the act by a parent or a flatmate
*sent a photo you’d rather nobody ever found
*played strip poker, or strip anything
*had a crush on a colleague and arranged meetings because of it
*done it somewhere with a public opening time
*used a dating app on the toilet and got a match
*climbed out of someone’s house before they woke up
*said the wrong name at the worst possible moment
*dated two people who found out about each other
`};
