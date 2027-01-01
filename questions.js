// The questions. Edit freely: the game reads whatever is here.
// One per line: English | Spanish. A line with no Spanish shows its English in both.
// English finishes "Keep your hand up if you've ever…", and comes back at the end as "You have…".
// Spanish finishes "Mantén la mano arriba si alguna vez…", and comes back as "Alguna vez…".
// So every line has to work both ways.
// 1: most people have. 2: about half. 3: not many, or not many admit it.
// A line that starts with * is naughty, and "Keep it clean" leaves it out.
const QUESTIONS = {
1: `
missed a train, a bus or a flight | has perdido un tren, un autobús o un avión
fallen asleep in front of a film you chose yourself | te has dormido viendo una película que habías elegido tú
sent a message to the wrong person | has mandado un mensaje a quien no era
pretended to know who someone was for a whole conversation | has pasado una conversación entera fingiendo que sabías con quién hablabas
waved back at someone who wasn’t waving at you | has devuelto un saludo que no era para ti
said “I’m five minutes away” from your own sofa | has dicho «llego en cinco minutos» desde tu propio sofá
laughed at a joke you didn’t understand | te has reído de un chiste que no habías pillado
googled yourself | te has buscado en Google
eaten something that had been on the floor | te has comido algo que se había caído al suelo
blamed the traffic when there was no traffic | le has echado la culpa al tráfico cuando no había tráfico
re-gifted a present | has regalado algo que te habían regalado a ti
pushed a door that clearly said pull | has empujado una puerta que ponía bien claro «tirar»
hidden from someone you knew in a supermarket | te has escondido de un conocido en el supermercado
pretended to be on the phone to avoid talking to someone | has fingido que hablabas por teléfono para no pararte con alguien
gone to the wrong address and only noticed at the door | te has equivocado de dirección y no te has dado cuenta hasta llegar a la puerta
forgotten someone’s name seconds after hearing it | has olvidado un nombre a los tres segundos de oírlo
cried at an advert | has llorado con un anuncio
worn the same thing three days running | has llevado la misma ropa tres días seguidos
lied about having read a book | has dicho que te habías leído un libro y era mentira
said you loved a present you hated | has dicho que te encantaba un regalo que te horrorizaba
eaten the last one and kept quiet | te has comido el último trozo y te has callado
been locked out of your own home | te has quedado en la calle sin llaves de tu propia casa
looked for your phone while you were holding it | has buscado el móvil mientras lo tenías en la mano
walked into a glass door | te has dado contra una puerta de cristal
told someone you never got their message | has dicho que un mensaje no te había llegado, y vaya si te había llegado
set an alarm and slept straight through it | has puesto el despertador y has seguido durmiendo como si nada
said “you too” when it made no sense at all | has contestado «igualmente» cuando no venía a cuento
bought clothes that still have the label on | has comprado ropa que sigue con la etiqueta puesta
burnt something so badly you had to order in | has quemado tanto la cena que tuviste que pedir una pizza
talked to a pet as if it might answer | le has hablado a una mascota como si fuera a contestarte
accepted terms and conditions without reading a word | has aceptado las condiciones de uso sin leer ni una palabra
laughed at the worst possible moment | te ha dado la risa en el peor momento posible
got lost with the map open in your hand | te has perdido con el mapa abierto en la mano
rehearsed an argument in the shower | has ensayado una discusión en la ducha
cancelled plans and felt nothing but joy | has cancelado un plan y solo has sentido felicidad
dropped your phone in water | se te ha caído el móvil al agua
sung the wrong words with total confidence | has cantado la letra mal con toda la seguridad del mundo
turned the music down so you could see better | has bajado la música del coche para ver mejor
stolen a chip off someone else’s plate | le has robado patatas fritas del plato a otra persona
ignored a call and texted “sorry, just missed you” | has dejado sonar el móvil y luego has escrito «perdona, no lo había oído»
`,
2: `
fallen asleep at the cinema or the theatre | te has dormido en el cine o en el teatro
cut your own hair and regretted it | te has cortado el pelo en casa y te has arrepentido
been to a wedding where you didn’t know the couple | has ido a una boda sin conocer a los novios
walked out of a restaurant because of the prices | te has levantado de un restaurante al ver los precios
lied to get out of a wedding, a birthday or a christening | has mentido para librarte de una boda, un cumpleaños o una comunión
sent a message about someone to that same person | has mandado un mensaje criticando a alguien justo a esa persona
broken something in someone’s house and said nothing | has roto algo en casa ajena y no has dicho nada
been on television, even for a second | has salido en la tele, aunque fuera un segundo
called a teacher or a boss “mum” or “dad” | has llamado «mamá» o «papá» a un profesor o a un jefe
turned up to a party on the wrong day | te has presentado en una fiesta el día que no era
left a party without saying goodbye to anyone | te has ido de una fiesta a la francesa, sin despedirte de nadie
lied about your age | has mentido sobre tu edad
got on the wrong train or bus and stayed on out of pride | te has subido al tren o al autobús equivocado y has seguido hasta el final por orgullo
faked being ill to get a day off | has fingido estar fatal para no ir a trabajar o a clase
been sent out of a classroom | te han echado de clase
eaten a whole cake by yourself | te has comido una tarta entera sin ayuda
stalked an ex online and liked something by accident | has cotilleado el perfil de un ex y le has dado a «me gusta» sin querer
fallen over in front of a crowd | te has caído delante de un montón de gente
taken something from a hotel that wasn’t the shampoo | te has llevado de un hotel algo que no era el champú
split your trousers in public | se te han roto los pantalones en público
had a haircut so bad you wore a hat for weeks | te han hecho un corte de pelo tan malo que has llevado gorra semanas
got stuck in a lift | se ha parado un ascensor contigo dentro
called in a favour you’re still a bit ashamed of | has pedido un favor que todavía te da un poco de vergüenza
slept in an airport | has dormido en un aeropuerto
pretended to like a partner’s cooking for months | has fingido durante meses que te gustaba cómo cocinaba tu pareja
sneaked your own food or drink into somewhere you shouldn’t | has colado comida o bebida donde no se podía
been stung, bitten or chased by an animal | te ha picado, mordido o perseguido un animal
gone back to bed after telling everyone you were up | has vuelto a la cama después de decir a todo el mundo que ya estabas en pie
performed on a stage in front of strangers | has actuado en un escenario delante de desconocidos
pretended not to be at home when the doorbell rang | han llamado al timbre y has fingido que no había nadie en casa
eaten food out of a bin, even if it was right on top | te has comido algo de la basura, aunque estuviera encima de todo
read a message on someone else’s phone | has leído un mensaje en el móvil de otra persona
told a child a complete lie to win an argument | le has contado a un niño una mentira enorme para ganar una discusión
got a nickname you’ve never told your partner about | has tenido un mote que tu pareja todavía no conoce
clapped at the wrong moment in a concert | has aplaudido en un concierto cuando no tocaba
injured yourself doing something nobody would call a sport | te has lesionado haciendo algo que nadie llamaría deporte
been asked to leave a bar, a shop or a library | te han invitado a irte de un bar, una tienda o una biblioteca
left a voicemail or a voice note you’d pay to delete | has mandado un audio que pagarías por borrar
*kissed someone whose name you didn’t know | has besado a alguien sin saber cómo se llamaba
*kissed someone in this room you didn’t arrive with | has besado a alguien de esta sala que no ha venido contigo
*been walked in on | te han pillado en plena faena
*swum naked | te has bañado sin ropa
*had a hangover that lasted two days | has tenido una resaca de dos días
*been sick somewhere you really shouldn’t have | has vomitado donde no debías, pero nada
*sent a flirty message to the wrong person | has mandado un mensaje subido de tono a quien no era
*made an excuse to escape halfway through a date | te has inventado una excusa para huir a mitad de una cita
*been on a date with someone just for the free dinner | has quedado con alguien solo por la cena gratis
*fancied a friend’s brother, sister, mum or dad | te ha gustado el hermano, la hermana, el padre o la madre de un amigo o una amiga
`,
3: `
been in a newspaper | has salido en el periódico
ridden in a police car | te has subido a un coche de policía
missed your own birthday party, or slept through it | te has perdido tu propia fiesta de cumpleaños, o te la has pasado durmiendo
gone on holiday with someone and come home without speaking | te has ido de vacaciones con alguien y habéis vuelto sin hablaros
been mistaken for someone famous | te han confundido con alguien famoso
quit a job on the spot | has dejado un trabajo en el acto
met someone famous and said something stupid | has conocido a alguien famoso y le has soltado una tontería
been on stage in costume as an animal | has salido a un escenario con disfraz de animal
gone to an airport on the wrong day, or to the wrong airport | has ido al aeropuerto el día que no era, o al aeropuerto que no era
fainted in public | te has desmayado en público
been rescued by professionals | te han tenido que rescatar los bomberos, los socorristas o similar
got a tattoo you regret | te has hecho un tatuaje del que te arrepientes
been to a fancy dress party where nobody else dressed up | has ido con disfraz a una fiesta donde nadie más iba disfrazado
won a prize you didn’t deserve | has ganado un premio que no te merecías
crashed a wedding or a party you weren’t invited to | te has colado en una boda o en una fiesta
pretended to speak a language and been found out | has dicho que hablabas un idioma y te han pillado
been banned from somewhere | te han prohibido la entrada en algún sitio
set fire to something by accident | le has prendido fuego a algo sin querer
used a false name with a stranger for a whole evening | le has dado un nombre falso a alguien y lo has mantenido toda la noche
hidden in a cupboard, under a bed or behind a curtain as an adult | te has escondido en un armario, debajo de una cama o detrás de una cortina con edad de no hacerlo
hitchhiked | has hecho autostop
flooded a kitchen or a bathroom | has inundado una cocina o un baño
changed countries, jobs or hair because of a break-up | has cambiado de país, de trabajo o de pelo por una ruptura
been thrown out of a taxi | te han echado de un taxi
been kissed or proposed to by a complete stranger | un completo desconocido te ha besado o te ha pedido matrimonio
eaten an insect on purpose | te has comido un insecto a propósito
broken a bone in a really stupid way | te has roto un hueso de la manera más tonta
driven or cycled into something that wasn’t moving | te has estampado, en coche o en bici, contra algo que no se movía
been caught talking about someone who was right behind you | te han pillado criticando a alguien que estaba justo detrás
spent the night somewhere because you couldn’t find the way out | has pasado la noche en un sitio porque no encontrabas la salida
lied in a job interview and got the job | has mentido en una entrevista de trabajo y te han cogido
shaved off something you couldn’t put back | te has afeitado algo que luego no podías volver a pegarte
had to climb in through your own window | has tenido que entrar en tu casa por la ventana
cried in front of your boss | has llorado delante de tu jefe o tu jefa
woken up in a town you didn’t mean to be in | te has despertado en una ciudad o un pueblo donde no pensabas estar
*had a fling on holiday and never learned their surname | has tenido un lío de verano y nunca supiste su apellido
*been to a nudist beach and joined in | has ido a una playa nudista y has participado
*got back together with an ex you’d sworn to block | has vuelto con un ex al que habías jurado bloquear
*kissed two people on the same night | has besado a dos personas la misma noche
*had to leave somewhere without your underwear | te has ido de algún sitio sin la ropa interior
*faked it, and deserved an award | has fingido, y era para darte un Goya
*been caught in the act by a parent or a flatmate | te ha pillado en plena acción un familiar o alguien del piso
*sent a photo you’d rather nobody ever found | has mandado una foto que prefieres que no aparezca nunca
*played strip poker, or strip anything | has jugado al strip poker, o al strip lo que fuera
*had a crush on a colleague and arranged meetings because of it | te ha gustado alguien del trabajo y has convocado reuniones por eso
*done it somewhere with a public opening time | lo has hecho en un sitio con horario de apertura al público
*used a dating app on the toilet and got a match | has usado una app de citas en el váter y has hecho match
*climbed out of someone’s house before they woke up | te has escapado de una casa antes de que la otra persona se despertara
*said the wrong name at the worst possible moment | has dicho el nombre que no era en el peor momento posible
*dated two people who found out about each other | has salido con dos personas a la vez y se han enterado
`};
