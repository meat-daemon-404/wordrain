// words.js — WORDRAIN's built-in dictionary: common English words a player can
// build from falling letter tiles. Validation only: the game accepts a tray
// word when it appears here. Kept deliberately everyday — exotic words would
// frustrate, and the falling letters are weighted toward common spellings.

const WORD_LIST_TEXT = `
the of and a an in is it you that he was for on are as with his they at be
this have from or one had by word but not what all were we when your can said
there use each which she do how their if will up other about out many then
them these so some her would make like him into time has look two more write
go see number no way could people my than first water been call who oil its
now find long down day did get come made may part over new sound take only
little work know place year live me back give most very after thing our just
name good man think say great where help through much before line right too
mean old any same tell boy follow came want show also around form three small
set put end does another well large must big even such because turn here why
ask went men read need land different home us move try kind hand picture again
change off play spell air away animal house point page letter mother answer
found study still learn should world high every near add food between own
below country plant last school father keep tree never start city earth eye
light thought head under story saw left few while along might close something
seem next hard open example begin life always those both paper together got
group often run dog horse cat bird fish book sun moon star rain snow wind
fire rock road door room song love heart hand head foot eye ear nose mouth
king queen jack ace card game play ball doll kite cake milk bread rice egg
fish meat fruit apple grape lemon melon peach pear plum fig nut corn bean
pea soup salt sugar tea coffee juice water beer wine cup plate bowl spoon
fork knife table chair bed desk lamp clock watch phone key door bell ring
blue red green gold pink gray black white brown orange purple silver happy
sad angry tired hungry thirsty hot cold warm cool wet dry big small long
short tall high low fast slow easy hard soft loud quiet bright dark clean
dirty rich poor young old new good bad right wrong true false open shut full
empty heavy light strong weak brave kind funny smart silly proud shy bold
calm wild free safe sorry glad mad sick well fine nice sweet sour bitter
fresh raw cooked fried baked boiled garden flower grass leaf root branch
river lake sea ocean beach island mountain valley forest desert field farm
barn cow pig sheep goat duck hen dog cat mouse rabbit bear wolf fox deer
snake frog bee ant spider whale shark crab shrimp snail worm butterfly
spring summer autumn winter morning night noon evening today tomorrow week
month year monday tuesday friday sunday family mother father sister brother
baby friend teacher student doctor farmer driver singer dancer writer actor
city town village street bridge park store shop market bank hotel school
hospital office library museum theater movie music dance story poem letter
number color shape circle square triangle line point north south east west
left right front back top bottom side center corner edge middle begin end
start stop go come walk run jump swim fly climb sing read write draw paint
cook eat drink sleep wake dream laugh cry smile shout whisper listen speak
talk tell ask answer call help thank please hello goodbye yes no maybe
always never sometimes often usually happy lucky ready busy free easy
airplane train bus car boat ship bike horse rocket plane travel trip map
world sun moon earth mars venus star comet sky cloud storm thunder rainbow
snow ice frost heat wave tide shore coast cliff cave hill plain plateau
kingdom castle tower bridge tunnel gate wall window roof floor stair garden
`;

const EXTRA_WORDS_TEXT = `
about above absent absorb abstract absurd accent accept access accident
accompany account accuse achieve acquire across action active activity actor
actual acute adapt address admire admit adopt advance adventure advise affair
affect afford afraid agency agenda agent agree ahead alarm album alert alike
alive alley allow almost alone aloud alpha already also alter always amateur
amazing among amount amuse analysis anchor ancient anger angle angry animal
announce annual another answer antique anxiety apart apology appear apple
apply approach approve april arch area argue arise armed army around arrange
arrest arrive arrow artist ashamed aside asleep aspect assault assert assess
asset assign assist assume assure athlete atmosphere attach attack attempt
attend attract audience author autumn avenue average avoid awake award aware
awful awkward bacon badge baggage balance balcony ball bamboo banana banner
barber barely bargain barn barrel base basic basin basket bath battle bay
beach beam bean bear beard beast beat beauty become bedroom beef before beg
begin behave behind belief bell belong below belt bench bend benefit berry
beside best betray better between beyond bible bid bill bind biology bird
birth bit bite bitter blade blame blank blast blaze bleed blend bless blind
block blood bloom blossom blow blue blur board boast boat body boil bold
bolt bomb bond bone bonus book boost boot border borrow boss bother bottle
bottom bounce bound bowl brain branch brand brave bread break breath breeze
brick bridge brief bright bring broad broke bronze brook broom brother brow
brown brush bubble bucket budget build bulk bullet bunch burden burn burst
bury bus bush business busy butcher butter button buyer cable cage cake
calculate calendar calm camera camp campaign campus can canal cancel cancer
candidate candle cannot canvas cap capable capital captain capture carbon
card care career careful carpet carry cart case cash cast castle casual cat
catalog catch cattle cause cease ceiling celebrate cell cent center century
ceremony certain chain chair chalk champion chance change channel chapter
character charge charity chart chase cheap check cheese chef chemical chest
chicken chief child chill chip chocolate choice choose chop church cigarette
circle citizen city civil claim class classic classroom clean clear clerk
clever click client climate climb clinic clock close cloth cloud club coach
coast coat code coffee coin cold collapse colleague collect college colony
color column comb combination combine comedy comfort company compare compete
complain complete complex compose computer concept concern concert conclude
condition conduct conference confidence conflict confuse congress connect
consent consider consist constant consult contact contain content contest
context continue contract contrast control convert cook cool cope copy core
corn corner correct cost cotton couch could council count county couple
course court cousin cover crack craft crash crazy cream create credit creek
crew crime crisis critic crop cross crowd crucial cruel cruise crush cry
cultural culture cup cure curious current curtain curve custom cycle dad
daily damage dance danger dare dark data date daughter dawn day dead deal
dean dear death debate debt decade decide declare decline deep deer defeat
defend define degree delay deliver demand democracy demonstrate dense deny
depart depend deposit depth deputy derive describe desert design desk
desperate destroy detail detect determine develop device diagram dial
dialogue diary die diet differ digest digital dinner direct dirty discount
discover discuss disease dish dismiss display distance distinct distribute
district divide doctor document dog doll domain donate door dose double
doubt down dozen draft drag drama draw dream dress drift drill drink drive
drop dry duck due dull dust duty each eager ear early earn earth ease east
easy eat economic edge edition editor educate effect effort egg either elbow
elder elect electric element elephant else email emerge emotion employ empty
enable encounter end enemy energy enforce engage engine engineer english
enhance enjoy enormous enough ensure enter entire entry envelope episode
equal equipment era error escape especially essay essential establish estate
estimate ethics evaluate even evening event every evidence evil exact exam
example exceed excellent except exchange excite excuse exercise exhibit
exist exit expect expense experience experiment expert explain explore export
expose express extend extra extreme eye fabric face fact factor fail fair
faith fall false family famous fan fancy far farm fashion fast fat fate
father fault favor fear feather february fee feed feel fellow female fence
festival few fiction field fierce fifth fight figure file fill film final
finance find fine finger finish fire firm first fiscal fish fishing fit
fitness five fix flag flame flash flat flavor flee fleet flesh flight float
flood floor flour flow fluent fly focus fog folk follow food fool foot for
force foreign forest forget fork form formal former forth fortune forward
found frame framework free freedom freeze frequent fresh friend frog from
front frost fruit fuel full fun function fund funeral funny fur furniture
further future gain galaxy gallery game gap garage garden gas gate gather
gay gear gender gene general genius genre gentle gentleman genuinely gesture
ghost giant gift girl give glad glance glass global glory glove goal goat
god gold golden golf good government governor grab grace grade grain grand
grant grape graph grasp grass grateful gray great green greet grid grief
grin grip grocery ground group grow growth guarantee guard guess guest guide
guilty guitar gun guy habit habitat hair half hall hand handle hang happen
happy hard hardly hat hate have hazard he head health healthy hear heart
heat heaven heavily heel height helicopter hell hello helmet help hen her
here hero herself hey high highlight highly highway hill him himself hint
hip hire his history hit hold hole holy home honest honey honor hope horizon
horn horror horse hospital host hot hotel hour house however huge human
humor hundred hungry hunt hurry hurt husband ice icon idea identify ignore
ill illegal image imagine immediate immigrant impact implement important
impose improve inch incident include income increase index indicate
individual industrial industry infant infection inflation influence inform
ingredient initial initially injury inner input inquiry insect inside insight
insist inspire install instance instead instrument insurance intellectual
intelligence intend intense intention interaction interest internal
international internet interpret interrupt interview into introduce invent
invest investigate invite involve iron island issue item itself jacket jail
january japanese jazz jeans jet jewel job join joint joke journal journey
joy judge juice jump june junior jury just keep key kick kid kill kind king
kiss kit kitchen knee knife knock know lab label labor lack ladder lady
lake lamp land landscape lane language lap large largely laser last late
later laugh laundry law lawn lawsuit layer lazy lead leaf league lean learn
least leather leave lecture left leg legal legend leisure lemon lend length
lens less lesson let letter level liberal liberty library license life
lifestyle lifetime lift light like likely limit line link lion lip liquid
list listen literally literature little live load loan local locate lock log
logic lonely long look loose lose loss lot loud love lover low lower luck
luggage lunch lung machine mad magazine magic mail main major make male mall
man manage manner manufacturer many map march margin mark marriage married
mask mass master match material math matter may mayor meal mean meanwhile
measure meat mechanism media medical meet melting member memory mental
mention menu mere merit mess metal method mexican middle might mild mile
milk mill mind mine minister minor minute miracle mirror miss mistake mix
mode model moderate modern modest mom moment money monitor month mood moon
moral more moreover morning mortgage most mother motion motor mount mouse
mouth move movie much multiple murder muscle museum music must mutual my
myself mystery naked name narrow nation native natural nature near nearby
nearly necessarily neck need negative negotiate neighbor neither nerve net
network never nevertheless new news next nice night nine no noble nobody nod
noise nomination none nonetheless nor normal north nose not note nothing
notice notion novel now nuclear number numerous nurse nut object obligation
observation observe obtain obvious occasion occupation occur ocean odd of
off offense offer officer official often oh oil ok old olympic on once one
ongoing onion online only onto open opera opinion opponent opportunity oppose
option or orange order ordinary organ organic organization organize origin
other others ought our ourselves out outcome outer outlet outline output
outside oven over overall overcome owe own owner pace pack package page pain
paint pair palace pale panel panic pant paper parade parent park part
participant participate particular partly partner party pass passage
passenger passion past patch path patience patient pattern pause pay payment
peace peak peanut peer pen penalty pencil people pepper per perception
perfect perhaps period permanent permit person personal perspective persuade
pet phase phenomenon philosophy phone photo phrase physical piano pick
picture pie piece pig pile pilot pin pink pioneer pipe pitch place plain
plan plane planet planning plant plastic plate platform play please pleasure
plenty plot plus pm pocket poem poet point police policy poll pollution pool
poor pop popular population port pose position positive possess possibility
possible post pot potato potential pound pour powder power practical praise
pray precisely predict prefer pregnancy premise preparation prepare presence
present president press pressure pretend pretty prevent previous price pride
priest primarily prime principal print prior prison private prize probably
problem procedure proceed process produce profession professor profile
profit program progress project promise prompt proof proper property
proposal proposed prospect protect proud prove provide psychology public
publication publish publisher pull punishment pupil pure purple purpose
pursue push put puzzle qualify quality quarter quickly quiet quit quite
quote race racial radio rail rain raise range rank rapid rare rate rather
rating ratio raw reach react read ready real realm rear reason rebel receive
recent recently recession recipe recognition recognize record recover red
reduce reflect reform refuse regard region register regular regulate
reinforce reject relate relation relationship relax release relevant relief
religion rely remain remember remind remote remove rent repair repeat replace
reply report represent republic request require rescue research resemble
reservation resident resist resolution resolve resort resource respect
respond response responsibility rest restaurant restore restrict result
resume retailer retain retire return reveal revenue review revolution reward
rhythm rib rice rich rid ride rifle right rigid ring riot rise risk rival
river road rock role roll roof room root rope rose rough roughly round route
routine row rub rude rule run rural rush russian sacred sad safe sail salad
salary sale salt same sample sanction sand satisfy sauce save saving say
scale scan scared scenario scene schedule scheme scholar school science
scientific scientist scope score scratch screen script sea search season
seat second secret section sector secure see seed seek seem segment seize
select self sell senator send senior sense sensitive sentence separate
sequence series serious serve session set setting settle seven several
severe sex sexual shade shadow shall shame shape share sharp she sheep sheet
shelf shell shelter shift shine ship shirt shock shoe shoot shore short shot
should shoulder shout show shower shut shy sick side sigh sight sign signal
significance significant silence silent silk silly silver similar simple
since sing singer single sink sir sister sit site situation six size ski
skill skin skirt sky slave sleep slice slide slight slim slip slope slow
small smart smell smile smoke smooth snake snap snow so soap soccer social
society sock sodium soft software soil solar soldier solid solution solve
some son song soon sophisticated sorry sort soul sound soup source south
southern space spare speak special species specific speech speed spend
sphere spill spin spirit split spokesman sponsor spoon sport spot spread
spring square squeeze stability stable staff stage stair stand star stare
start state statement station statue status stay steady steak steal steel
stem step stick still stir stock stomach stone stop store storm story stove
straight strange strategic strategy stream street strength stress stretch
strict strike string strip stroke strong structure struggle student studio
study stuff stupid style subject submit substance succeed such sudden suffer
sugar suggest suicide suit summer super supply support suppose supreme sure
surface surgery surprise surrounding survey survive suspect sustain swear
sweep sweet swim swing symbol symptom system table tactic tail take tale
talent talk tall tank tap tape target task taste tax taxpayer tea teach
team tear technical technique technology teen telephone telescope tell
temperature temple temporary ten tend tension tent term terrible territory
terror test text than thank that the theater their theme themselves then
theory therapy there therefore these they thick thin thing think third this
those though thought thousand threat three throat through throughout throw
thus ticket tide tie tight tile till timber time tin tiny tip tire tired
title to tobacco today toe together tomato tomorrow ton tone tongue tonight
too tool tooth top topic toss total touch tough tour toward tower town toy
trace track trade tradition traffic trail train transfer transform translate
transportation travel tray treasure treatment treaty tree trend trial tribe
trick trigger trip troop trouble truck true truly trunk trust truth try tube
tunnel turn tv twelve twenty twice twin two type typical ugly ultimate
ultimately unable uncertain uncle under undergo understand unemployment
unexpected unfortunately uniform union unique unit united universe unknown
unless unlike unlikely until unusual up upon upper upset urban urge us use
used useful user usual utility vacation valley valuable value van variable
variation various vary vast vegetable vehicle venture verbal verdict version
very vessel veteran via victim victory video view village violate violence
virtually virus visible vision visit visual vital voice volume volunteer
vote voter vs vulnerable wage waist wait wake walk wall wander want war warm
warn wash waste watch water wave way we weak wealth weapon wear weather
wedding week weekend weekly weigh welcome welfare well west western wet
what whatever wheat wheel when whenever where whereas whether which while
whisper white who whole whom whose why wide widely wife wild will win wind
window wine wing winner winter wipe wire wisdom wise wish with withdraw
within without witness wolf woman wonder wood wooden word work worker world
worried worry worth would wound wrap wrist write wrong yard yeah year yell
yellow yes yesterday yet yield you young your yours yourself youth zone zoo
`;

// Thematic words a WORDRAIN player will reach for first, checked by hand.
const THEME_WORDS_TEXT = `
stack melt combo rainy wordy letters alphabet player triple quest quick
zebra quiz catch tile tray spell stormy drizzle thundery shower puddle
splash soaked damp drip drop deluge monsoon tempest cloudy windy foggy
misty gusty breeze squall cyclone rainbow hail sleet frosty snowy icy
`;

const WORD_SET = new Set(
  (WORD_LIST_TEXT + EXTRA_WORDS_TEXT + THEME_WORDS_TEXT)
    .split(/\s+/)
    .map((w) => w.trim().toUpperCase())
    .filter((w) => /^[A-Z]{3,10}$/.test(w)),
);

export function isWord(word) {
  return WORD_SET.has(String(word).toUpperCase());
}

export function dictionarySize() {
  return WORD_SET.size;
}
