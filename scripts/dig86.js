const fs=require('fs');
const D=require('./data.js');
const {NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH}=D;
let N=Math.max(...Object.keys(NOTES).map(Number).filter(n=>!isNaN(n)));
const note=t=>{N++;NOTES[String(N)]=t;return String(N)};
const set=(k,f,v)=>{if(!PEOPLE[k])throw new Error('missing '+k);PEOPLE[k][f]=v};

const GWS='George W. Schuyler, <i>Colonial New York: Philip Schuyler and His Family</i> (New York, 1885). <a href="https://archive.org/details/colonialny01schurich">archive.org</a>';
const PEAR='Jonathan Pearson, <i>Contributions for the Genealogies of the First Settlers of the Ancient County of Albany</i> (Albany, 1872). <a href="https://archive.org/details/contributionsfor00pearuoft">archive.org</a>';
const WHITE='Philip L. White, <i>The Beekmans of New York in Politics and Commerce, 1647\u20131877</i> (New York, 1956). <a href="https://archive.org/details/beekmansofnewyor01whit">archive.org</a>';
const DUTCH='<i>Records of the Reformed Dutch Church in New Amsterdam and New York: Marriages</i>. <a href="https://archive.org/details/recordsofreforme01coll">archive.org</a>';
const DEL='Maturin L. Delafield, \u201cWilliam Smith, Judge of the Supreme Court of the Province of New York\u201d, <i>Magazine of American History</i> vi (April 1881), pp. 264\u2013283. <a href="https://archive.org/details/sim_magazine-of-american-history-with-notes-and-queries_1881-04_6_4">archive.org</a>';

/* ---------- MARGARITA VAN SLICHTENHORST ---------- */
const nMarg=note('George W. Schuyler opens his section on her, printed page 167: \u201c<b>WAS a remarkable woman.</b> She was the only daughter of Brant Arentse Van Slichtenhorst, resident-director of the colony of Rensselaerwyck. '+
 'After the death of her husband, she assumed entire control of the estate, according to the terms of the will, and <b>managed the large property for about twenty-eight years</b>. '+
 'When she made her will, two years before her death, she could say that the estate had not been \u201clessened by fire, or war, or other losses,\u201d but \u201cby the blessing of Almighty God, she had acquired and purchased real and personal estate,\u201d and added to it.\u201d '+
 'Page 170, on the division of 16 August 1707: \u201cShe then proceeds to divide her own property, and that of her late husband\u2026 into eight equal parts, one each for her seven living children, and one for the widow and heirs of her deceased son Brant\u2026 '+
 'She appointed her sons Peter and Johannes, and son-in-law Robert Livingston, executors. <b>She survived two years.</b>\u201d '+GWS);

const nMargWar=note('Two glimpses of her in the crisis years, both from Schuyler. Page 168, on the Albany subscription of 1689 to raise a hundred men against the French: '+
 '\u201cMrs. Schuyler\u2019s subscription, twenty pounds, was <b>the largest but one on the list</b>.\u201d She later advanced the convention eighteen pounds more, \u201cbut as it was not a gift she was careful to have a bond signed by the officers of the convention.\u201d '+
 'Page 169, Jacob Leisler writing to his commissioners on 19 May 1690 and repeating what he had heard: \u201cthat <b>ye Widow Schuyler beat Capn Milborne</b>, &amp; that you all three were forced to fly out of ye towne &amp; were gone to Esopus &amp; Peter Schuyler was in ye fort.\u201d '+
 'Schuyler\u2019s own comment: \u201cIf the Widow Schuyler <i>beat</i> Captain Milborne, and forced the three commissioners to fly, her Van Slichtenhorst blood must have been at fever heat.\u201d '+GWS);

set('TmargSl','dates','c. 1628\u2013c. 1709');
set('TmargSl','bio','Married Philip Pieterse Schuyler in December 1650 and had ten children{'+note('Pearson, printed page 98: \u201cCol. Philip Pieterse Schuyler\u2026 was a trader and farmer and resided on a bouwery, at the Flats below the present village of West Troy; '+
 'died March 9, 168[3-4], and was buried on the 11th in the church. His wife, Margareta Van Slichtenhorst, dau. of Brant Aertse Van S., he m. Dec. 12 (22), 1650.\u201d He then lists ten children. '+
 '(Munsell\u2019s <i>Collections</i> prints the marriage as \u201c22d Dec., 1633\u201d, which cannot be right \u2014 his own clause \u201cat the age of 22 years\u201d only works for 1650.) '+PEAR)+'}. '+
 'Her father was Brant van Slichtenhorst, the director of Rensselaerswyck{'+nMarg+'}.\n\n'+
 'When her husband died in 1684 she took the whole estate into her own hands and ran it for about twenty-eight years. '+
 'Her will could say that in all that time it had not been \u201clessened by fire, or war, or other losses\u201d, but that she had added to it{'+nMarg+'}. '+
 'In the Albany subscription of 1689, raised to put a hundred men in the field against the French, hers was the largest contribution but one; when she lent the convention eighteen pounds more she took care to have a bond for it{'+nMargWar+'}. '+
 'And in May 1690 Jacob Leisler wrote to his commissioners that he had heard \u201cthat ye Widow Schuyler beat Capn Milborne, &amp; that you all three were forced to fly out of ye towne\u201d{'+nMargWar+'}.\n\n'+
 'In August 1707 she divided everything into eight parts, one for each of her seven living children and one for her dead son Brant\u2019s widow and heirs, with her sons Peter and Johannes and her son-in-law Robert Livingston as executors{'+nMarg+'}. '+
 'Her death year here used to read 1711. No source gives her one at all. Her biographer says she made her will two years before she died and that after the 1707 agreement \u201cshe survived two years\u201d, which points at about 1709; the date has been changed to match the evidence rather than the round number. '+
 'One more caution: he calls her Brant\u2019s \u201conly daughter\u201d, and she was not \u2014 Pearson has a sister Alida, who married a Schuyler cousin, and the two women are easily confused.');

/* ---------- PIETER SCHUYLER ---------- */
const nPieter=note('Schuyler, printed page 302, opening the chapter on him: \u201cLITTLE is known of the early life of Peter Schuyler\u2026 the destruction of family papers leaves us in great ignorance of his private life. '+
 'We know that he was born September 17, 1657, and that he was buried on February 22, 1724, having died two or three days before.\u201d '+
 'Page 323: \u201cHis abilities\u2026 were appreciated by Governor Dongan, by whom, in March, 1685, he was appointed lieutenant of cavalry in the militia of Albany, from which in a few years he rose to the rank of colonel, '+
 '<b>the highest grade conceded to a native New Yorker</b>\u2026 A month later, Peter Schuyler was appointed by Governor Dongan Judge of the Court of Oyer and Terminer, for the term of one year, and in the following October, a justice of the peace. '+
 '<b>On July 22, 1686, Albany was incorporated as a city, and Peter Schuyler was appointed its first mayor.</b>\u201d '+
 'Beware the second volume of the same work, which says at page 90 that he \u201cdied in February, 1734\u201d \u2014 ten years out, against his own first volume and against Pearson. '+GWS);

const nEmbassy=note('The Assembly\u2019s resolution of 1710, printed in <i>Colonial New York</i> vol. II, page 33: \u201cResolved, that the humble address of the lieutenant-governor, Council, and General Assembly of this colony, to the queen, '+
 'be committed to the charge and care of Colonel Peter Schuyler, to be presented by himself to her sacred majesty, he being a person who, not only in the last war (when he commanded the forces in chief at Canada), but in the present has performed faithful service '+
 'to this and the neighboring colonies\u2026\u201d and then: \u201cSchuyler and his party sailed for England in December, 1710, and were absent seven months.\u201d '+
 'The same volume, page 94: \u201cPeter Schuyler left no will. He disposed of his large estate to his heirs a year or more before his death, apparently to avoid the risk of misunderstandings among them.\u201d '+
 '<a href="https://archive.org/details/colonialnewyork00unkngoog">archive.org</a>');

set('TpieterS','bio','Born on 17 September 1657 and buried on 22 February 1724, a few days after his death{'+nPieter+'}. '+
 'Governor Dongan made him a lieutenant of cavalry in the Albany militia in March 1685, and he rose to colonel \u2014 \u201cthe highest grade conceded to a native New Yorker\u201d; a month later he was a judge of oyer and terminer, by October a justice of the peace, '+
 'and when Albany was incorporated as a city on 22 July 1686 he was appointed its first mayor, which he remained until 1694{'+nPieter+'}.\n\n'+
 'In 1710 the colony sent him to London with the delegation remembered as the Four Indian Kings. The Assembly put its address to Queen Anne \u201cin the charge and care of Colonel Peter Schuyler, to be presented by himself to her sacred majesty\u201d, '+
 'and the party sailed that December and was away seven months{'+nEmbassy+'}. '+
 'He left no will: he had divided his estate among his heirs a year or more before he died, \u201capparently to avoid the risk of misunderstandings among them\u201d{'+nEmbassy+'}.');

/* ---------- JUDGE HENDRICK BEEKMAN ---------- */
const nHB=note('White\u2019s chapter on him. Page 74: \u201cin 1681 Henry married Johanna Lopers, daughter of a Swedish sea captain, and from then on his name is to be found with increasing frequency among the public records.\u201d '+
 'Page 75, on his first act as an Ulster justice: a group of citizens petitioned the governor \u201cthat we may have liberty, by charter to this county, to choose our own officers to every town court by the Major[ity] voice of the Freeholders\u201d \u2014 '+
 '\u201c<b>Every signer of the petition was at once arrested, probably at Henry\u2019s instigation, and indicted for riot.</b>\u2026 Henry, the popular representative, had become a judicial upholder of the prerogatives of Henry, the executive.\u201d '+
 'Also page 75: \u201cIn 1685 he and Thomas Chambers\u2026 received a summons to appear before the Governor and Council to explain why they had resisted John Ward, identified only as \u2018bell ringer,\u2019 in the execution of his duties.\u201d '+
 'Page 76: a commission \u201cas captain of a \u2018troop of horse\u2019 in the Provincial militia\u201d, and \u201cin 1685 he did acquire 830 acres in an area known by the Indian name of Mogewarsinck\u201d. '+WHITE);

const nHBland=note('White, page 93, on the two great patents: the Rhinebeck grant covered \u201cmost if not all of what is now the town of Rhinebeck, an area of 21,766 acres or about 34 square miles\u2026 '+
 'The larger of Henry\u2019s grants was an area in the southeast corner of Dutchess County. Referred to as the Beekman Patent, it included all of the present towns of Unionvale and Beekman and parts of Lagrange, Pawling, and Dover. '+
 '<b>The total area was about 84,000 acres or 130 square miles</b>\u2026 the quit-rent a moderate 40 shillings annually for each patent.\u201d '+
 'The same page carries Lord Bellomont\u2019s list of \u201cthe following Extravagant Grants, vizt. Colonel Smith\u2019s\u2026 Phillip\u2019s\u2026 Beckman\u2019s\u2026 Schuyler\u2019s\u2026 Livingston\u2019s\u2026 Ranslaer\u2019s\u201d. '+
 'Page 117, on his death: \u201cThe session ended September 1, 1716, with Henry seemingly still in full vigor, but the next known reference to him, only a few months later, is an order that his widow be paid his accumulated salary as Assemblyman. '+
 'The circumstances of Henry\u2019s death are not known\u2026 <b>there is no copy of his will and no inventory of his estate.</b>\u201d '+WHITE);

set('ThendrickB','dates','1652\u20131716');
set('ThendrickB','bio','A justice of the peace for Ulster County from January 1684, which in that county meant sitting as the court of sessions and naming the magistrates of every town in it{'+nHB+'}. '+
 'His first recorded use of the office was against the men who had petitioned for the right to elect their own town officers: every one who signed was arrested and indicted for riot, probably at his instigation. '+
 'His biographer puts it drily \u2014 \u201cHenry, the popular representative, had become a judicial upholder of the prerogatives of Henry, the executive\u201d{'+nHB+'}. '+
 'The year after, he and Thomas Chambers were summoned before the governor to explain why they had obstructed the bell-ringer in the execution of his duties, and seem to have got off{'+nHB+'}. '+
 'He was a captain of horse in the provincial militia and married Johanna Lopers in 1681{'+nHB+'}.\n\n'+
 'What he really dealt in was land. Besides 830 acres at Mogewarsinck on the Rondout, he held the Rhinebeck patent of 21,766 acres and the Beekman patent in south-east Dutchess of about 84,000 \u2014 a hundred and thirty square miles \u2014 '+
 'each at a quit-rent of forty shillings a year{'+nHBland+'}. '+
 'Lord Bellomont put Beekman\u2019s name on his list of \u201cExtravagant Grants\u201d alongside the Livingstons\u2019, the Schuylers\u2019 and the Van Rensselaers\u2019, all of whom are also in this tree{'+nHBland+'}.\n\n'+
 'He was alive and in the Assembly on 1 September 1716 and dead within months; nobody recorded how. Neither his will nor an inventory survives, and what is known of the will comes from a deed his widow signed in 1717 to execute it{'+nHBland+'}.');

/* ---------- COL. HENRY BEEKMAN ---------- */
const nHB2=note('White, page 163: \u201cHe was also a tax assessor in Rhinebeck in 1717, a land speculator on his own in the early 1720\u2019s, and a militia leader. '+
 'When one of the Dutchess Assemblymen died in 1724 Henry, then thirty-six and a colonel in the militia, was elected to replace him.\u201d '+
 'Page 207: \u201cHenry Beekman retired from the Assembly in 1758\u2026 he continued to enjoy the leisure of retirement at his home in Rhinebeck for nearly another score of years. '+
 '<b>When he died there on January 3, 1776, the Revolution for which he had helped to lay the groundwork was at last in progress.</b>\u201d '+WHITE);

const nMorav=note('White, page 188. In the spring of 1744, with war on and the frontier jumpy, Governor Clinton \u201cinstructed Colonel Beekman, commander of the militia in Dutchess County, '+
 'to investigate the charges that the Moravians were seducing the local Indians from their allegiance to the British. If he found cause for suspicion, Henry was to throw the leaders in jail. '+
 'He was also instructed to make a search for arms and ammunition and to disperse the Indian converts\u2026 Nevertheless the delegation was politely received; its members found few weapons and no ammunition. '+
 '<b>Henry imprisoned no one and caused none to disperse.</b> Furthermore, when Clinton himself summoned the missionaries to New York for further interrogation, Henry \u2018publicly defended them\u2026\u2019\u201d '+WHITE);

set('ThenryB','dates','1688\u20131776');
set('ThenryB','bio','Of Kingston and Rhinebeck, and the man who turned his father\u2019s patents into a political interest. He had the southern part of the Rhinebeck patent and a corn mill from his father in 1713, '+
 'was a tax assessor at Rhinebeck in 1717, and in 1724, a colonel of militia at thirty-six, was elected to the Assembly for Dutchess on the death of a sitting member{'+nHB2+'}. '+
 'He stayed there thirty-four years, retired in 1758, and lived on at Rhinebeck until 3 January 1776, dying with the Revolution already under way{'+nHB2+'}.\n\n'+
 'The best thing recorded of him is a refusal. In the spring of 1744 Governor Clinton ordered him, as commander of the Dutchess militia, to break up the Moravian mission to the Indians at Shekomeko \u2014 '+
 'to jail the leaders if he found cause, search for arms and ammunition, and disperse the converts. He went, was politely received, found few weapons and no ammunition, '+
 'and then imprisoned nobody and dispersed nobody; when Clinton summoned the missionaries to New York himself, Beekman \u201cpublicly defended them\u201d{'+nMorav+'}.\n\n'+
 'Janet Livingston was his first wife, and she was not a daughter of the first lord of Livingston Manor but of that lord\u2019s nephew \u2014 a distinction the printed sources are careful about and family memory often is not{'+note('White, page 160: \u201cHis first wife was Janet Livingston, <b>daughter of the nephew of</b> the first lord of Livingston Manor. After she died in 172[4] Henry married Gertrude Van Cortlandt.\u201d '+
 'E. B. Livingston\u2019s appendix gives her exactly: \u201cJanet, baptised Albany, 24 November, 1703; married Henry, son of Henry Beekman and Johanna Lopers, widow Joris Davidsen; died in 1724.\u201d '+WHITE+'; and E. B. Livingston, <i>The Livingstons of Livingston Manor</i>. <a href="https://archive.org/details/livingstonsofliv00newy">archive.org</a>')+'}.');

/* ---------- JOHANNA DE LOPER ---------- */
const nJoh=note('The marriage register of the Dutch church, under 1681: \u201c<b>Henricus Beeckman, j. m. Van N. Yorke, en Johanna Lopers, Wed. Van Joris Davidszen.</b>\u201d '+
 '(\u201cj. m.\u201d is <i>jonge man</i>, a bachelor; \u201cWed.\u201d is <i>weduwe</i>, widow.) From about 1670 this register is printed in columns and the scanner reads the date column separately from the names, '+
 'so no day can be attached to the entry from the text. '+DUTCH);

const nLuyt=note('A phantom father, worth naming so that nobody re-invents him. The 1912 Beekman book makes Johanna \u201cdaughter of <b>Captain Luyt Lopers</b> of Stockholm\u201d, and adds that another writer \u201cstates that Hendrick Beekman\u2019s wife was Joanna de Loper of Boston, daughter of a Dutch Admiral\u201d. '+
 'There was no Luyt Lopers. The marriage register of 1647 reads \u201cJacob Loper, <b>Capt. Luyt[enant]</b>, j. m. Van Stockholm\u201d \u2014 the rank was swallowed into a given name. '+
 'Riker has it right: \u201cHendrick, who also settled in Kingston, married, 1681, Johanna, widow of Joris Davidsen and <b>daughter of Capt. Jacob Loper</b>.\u201d '+
 'Three printed books, one real father and two invented ones. '+DUTCH);

set('TjohannaL','bio','The register of the Dutch church enters her marriage in 1681 as \u201cHenricus Beeckman, bachelor of New York, and Johanna Lopers, widow of Joris Davidszen\u201d \u2014 so the one line long held here about her is exactly right, and this is the record behind it{'+nJoh+'}.\n\n'+
 'Her husband\u2019s biographer is blunt about her standing: \u201calthough he himself had married in Johanna Lopers a woman of comparatively obscure family, Henry\u2019s children married into the \u2018best\u2019 families of the Province\u201d{'+nHBland+'}. '+
 'She outlived him, and in 1717 signed a deed executing the terms of his lost will, which had left her \u201cduring her naturall Life\u2026 whatever She should please to keep in her hands of his Estate of Land, houses, mill, negroes and what else She shall think fitt for her maintenance\u201d; '+
 'she then granted her three children \u2014 Henry, Catharine Rutsen and Cornelia Livingston \u2014 their father\u2019s real estate, reserving the Kingston house, the New York brewhouse, the mill on the Rondout and the Dutchess rents to herself for life{'+nHBland+'}.\n\n'+
 'Her father\u2019s name has been printed three different ways by three books, and two of them are wrong{'+nLuyt+'}.');

/* ---------- JACOB DE LOPER AND CORNELIA MELYN ---------- */
const nLopM=note('The marriage register, under 1647, on the last day of June: \u201c<b>Jacob Loper, Capt. Luyt[enant], j. m. Van Stockholm, en Cornelia Molyn, j. d. Van Amsterd.</b>\u201d '+
 'Then under 1653: \u201cJacobus Schellinger, van Amsterdam, en <b>Cornelia Melyns, Wed. Van Jacob Loper</b>\u201d \u2014 so he was dead within six years of the wedding. '+
 'The scan of this page is rough: capital M comes out \u201cAf\u201d, W comes out \u201cAV\u201d, and the surname reads \u201cLopei\u201d. '+DUTCH);

const nClute=note('Clute\u2019s <i>Annals of Staten Island</i>, printed page 29, in the account of Stuyvesant\u2019s feud with Cornelis Melyn: Stuyvesant \u201cgratified his animosity by acts of hostility to his antagonist\u2019s family. '+
 '<b>Jacob Loper, the son-in-law of the patroon, who had served under Stuyvesant in the West Indies, applied for permission to make a trading voyage to South River, Delaware, but it was peremptorily refused.</b> '+
 'The council, however, probably apprehensive of another appeal and reversal, favored the application; but the Director obstinately refused, and said, \u2018He shall not go.\u2019\u201d '+
 '<a href="https://archive.org/details/annalsofstatenis00clut">archive.org</a>');

set('TjacobLo','dates','d. by 1653');
set('TjacobLo','bio','A captain-lieutenant, and the register says where he came from in so many words: the Dutch church at New Amsterdam entered his marriage on the last day of June 1647 as '+
 '\u201cJacob Loper, Capt. Luyt., bachelor of Stockholm, and Cornelia Molyn, maiden of Amsterdam\u201d{'+nLopM+'}. '+
 'The rank is in the register too \u2014 which is how a later book turned it into a man called Luyt Lopers{'+nLuyt+'}.\n\n'+
 'He had served under Stuyvesant in the West Indies, and fell foul of him in New Netherland. '+
 'When Stuyvesant was at war with Cornelis Melyn, he took it out on Melyn\u2019s family: Jacob applied for leave to make a trading voyage to the Delaware, the council was in favour, '+
 'and the Director \u201cobstinately refused, and said, \u2018He shall not go\u2019\u201d{'+nClute+'}. '+
 'He was dead by 1653, when his widow married again{'+nLopM+'}. '+
 'No death, burial, will or inventory for him has been found.');

set('TcorneliaM','bio','Married Jacob de Loper at New Amsterdam on 30 June 1647, as \u201cCornelia Molyn, maiden of Amsterdam\u201d, and was a widow within six years: in 1653 the same register enters '+
 '\u201cJacobus Schellinger, van Amsterdam, and Cornelia Melyns, widow of Jacob Loper\u201d{'+nLopM+'}.\n\n'+
 'That she was the patroon\u2019s daughter rests on one sentence, not on a document. Clute, writing of Stuyvesant\u2019s campaign against Cornelis Melyn, calls Jacob Loper \u201cthe son-in-law of the patroon\u201d, '+
 'which can only mean through her{'+nClute+'}. '+
 'No printed list of Cornelis Melyn\u2019s children has been found anywhere, and no document names Cornelia as his daughter. It is very likely and it is not documented.');

/* ---------- CATALINA DE BOOGH ---------- */
const nSlander=note('White, pages 31\u201332. \u201cThe most trying of these concerned the reputation of his wife. This incident began when a poor sailor was observed distributing quantities of bread to the populace at large. '+
 'When asked the source of his bounty, the sailor revealed that a woman had given him a sum of sewant (wampum) as hush money. He volunteered further that he had discovered the woman, who wore a wedding ring, '+
 '\u2018in the bush\u2019 with a man who was not her husband. Encouraged by an appreciative audience the sailor added that he himself had come with the woman from the \u2018bush\u2019 to the \u2018Fresh Water\u2019 and had had \u2018such a kiss from her that I could scarcely compose myself.\u2019 '+
 'After considerable distortion by local gossip mongers the story at last reached William Beekman\u2019s ears with his wife and Cornelis Steenwyck\u2026 identified as the central figures.\u201d '+
 'Then: \u201cBy hailing each of those who told the story into court William was able to trace it back through three confessed gossips to the mariner\u2026 He denied that he had so identified the parties, '+
 'but <b>the court record ends dramatically, if prematurely, with an order for \u2018threatening of the preparation for, the Torture.\u2019</b>\u201d '+WHITE);

set('TcatalinaB','bio','Married Wilhelmus Beekman at New Amsterdam on 5 September 1649; the register enters them as \u201cWilhelmus Beeckman, bachelor of Zutphen, and Catalina de Boogh, maiden of Amsterdam\u201d{'+note('The marriage register, under 1649: \u201cden 5 Sept. Wilhelmu[s] Beeckman, j. m. Van Zutphen, en Cata[l]ina de [Boogh], j. d. Van Amsterd.\u201d '+
 'The scan mangles the surname to \u201cde Eooti\u201d, and Purple\u2019s index of the same page to \u201cde Boots\u201d. Note that White\u2019s book prints the date as 9 September, against the register\u2019s 5th. '+DUTCH)+'}. '+
 'Their first home was a farm at Harlem, where their neighbour was Jochem Pietersen Kuyter.\n\n'+
 'In 1658 her name was dragged through the New Amsterdam courts. A sailor handing out bread about the town was asked where he got the money, and said a married woman had paid him to keep quiet about finding her \u201cin the bush\u201d with a man not her husband, '+
 'adding that she had given him \u201csuch a kiss from her that I could scarcely compose myself\u201d. By the time the tale reached Beekman the woman in it was his wife. '+
 'He sued every person who had repeated it, traced it back through three confessed gossips to the sailor, who then denied naming anyone \u2014 '+
 'and the record breaks off with the court ordering \u201cthreatening of the preparation for, the Torture\u201d{'+nSlander+'}. '+
 'How it ended is not recorded, and nothing else of her life is: no baptism, no burial, no death date, no will.');

/* ---------- MATURIN LIVINGSTON ---------- */
const nMat=note('Delafield\u2019s genealogical appendix: \u201cJudge Maturin Livingston, of Staatsburgh, born 10th April, 1769; died 7th November, 1847, at the residence of his son-in-law, Major Joseph Delafield, N. Y. City, '+
 'and was buried in the Livingston vault of St. James\u2019 Church, Hyde Park. <b>Judge Livingston graduated with the highest honors at the College of New Jersey, 1786</b>; studied law and was admitted attorney; '+
 'was one of the members from New York to the Constitutional Convention of October, 1801; was appointed 10th October, 1804, Recorder of the City of New York; '+
 'and 3d February, 1823, Judge of the Court of Common Pleas for Dutchess County, <b>being the first appointment for the county under the Constitution of 1821</b>. '+
 'He married 30th May, 1798, Margaret\u2026 only child of Major General Morgan Lewis\u2026 <b>They had twelve children, all of whom survived their father, married, and with one exception had issue.</b>\u201d '+DEL);

set('Tmaturin','bio','Took his degree at the College of New Jersey \u2014 Princeton \u2014 with the highest honours in 1786, at seventeen, then read law and was admitted attorney{'+nMat+'}. '+
 'He sat for New York in the constitutional convention of October 1801, was made Recorder of the City of New York on 10 October 1804, '+
 'and on 3 February 1823 became judge of the court of common pleas for Dutchess County \u2014 the first appointment for that county under the new state constitution of 1821{'+nMat+'}. '+
 'His seat was Staatsburgh.\n\n'+
 'He married Margaret Lewis on 30 May 1798, the only child of Gen. Morgan Lewis, and they had twelve children, every one of whom outlived him and married{'+nMat+'}. '+
 'He died on 7 November 1847 at the house of his son-in-law Major Joseph Delafield in New York, and was buried in the Livingston vault at St James\u2019s, Hyde Park{'+nMat+'}.');

/* ---------- JUDGE WILLIAM SMITH ---------- */
const nWS=note('Delafield, printed page 264: \u201cJudge William Smith\u2026 was the eldest son of Thomas and Susanna (Odell) Smith. He was born at Newport Pagnell, England, on the 8th October, 1697, old style, and died in the city of New York 22d November, 1769.\u201d '+
 'Page 265: \u201cWith his father\u2019s family he arrived in New York 17th August, 1715, and shortly afterwards entered Yale College, where he was graduated in 1719\u2026 '+
 'such was his reputation as a classical and theological student, so pure was his life, that <b>he was offered the presidency of the college</b>\u2026 The tempting offer was declined\u2026 He was admitted to the bar 20th May, 1724.\u201d '+
 'Page 270: \u201cA few years later, 1760, he was offered by Lieutenant-Governor Colden, and <b>declined, the office of Chief Justice</b>, made vacant by the death of Mr. De Lancey\u2026 '+
 'In 1763 Mr. Smith accepted the appointment of Judge of the Supreme Court of the Province, and retained the office until his death.\u201d '+DEL);

const nZenger=note('Delafield, printed page 266: \u201cIn April, 1735, the same gentlemen represented John Peter Zenger, editor of the popular New York Weekly Journal\u2026 '+
 'The Judges refused to allow or hear the exceptions argued, <b>the Chief Justice in great heat exclaiming, \u2018You have brought it to that point that either we must go from the bench or you from the bar.\u2019</b> '+
 'The counsel refused to withdraw their plea, and boldly stood on their rights; thereupon, 16th April, 1735, an order was issued striking the names of James Alexander and William Smith from the list of attorneys.\u201d '+
 'They were restored in 1737 on condition that they gave up any claim to damages. '+DEL);

const nJews=note('Martha Lamb, <i>History of the City of New York</i>, vol. II, pages 573\u2013574, on the disputed Westchester election of 1737. \u201cWilliam Smith appeared as counsel for Van Horne\u2026 '+
 '<b>Smith denied the qualification of the Jews as electors</b>, some of them having voted for Philipse. A singular debate on the subject was the result, which occupied several days. '+
 'Murray urged the authority of the law which gave the suffrage to all freeholders of competent estates, not excepting \u2018the descendants of Abraham, according to the flesh.\u2019 '+
 'Smith\u2026 made a speech which convinced his audience that the honor of Christianity and the preservation of the Constitution was at stake\u2026 then turned to the sacrifice of Christ, '+
 'and so pathetically described the bloody tragedy on Mount Calvary, that one of the members cried out in agony, begging him to desist\u2026\u201d '+
 '<a href="https://archive.org/details/historyofcityofn02lamb">archive.org</a>');

set('TjudgeWS','dates','1697\u20131769');
set('TjudgeWS','bio','Born at Newport Pagnell in Buckinghamshire on 8 October 1697, old style, and brought to New York with his father\u2019s family on 17 August 1715. '+
 'He went straight to Yale, graduated in 1719, was offered the presidency of the college and declined it, and was called to the bar on 20 May 1724{'+nWS+'}.\n\n'+
 'In April 1735 he and James Alexander appeared for John Peter Zenger, and when they challenged the composition of the court the chief justice told them \u201cyou have brought it to that point that either we must go from the bench or you from the bar\u201d. '+
 'They refused to withdraw, and on 16 April both men were struck off the roll of attorneys; they were restored two years later on giving up any claim to damages{'+nZenger+'}. '+
 'He was made attorney general in 1752, sworn of the Council in 1753, and sent to the Albany Congress in 1754. '+
 'In 1760 Lieutenant-Governor Colden offered him the chief justiceship and he declined it; he took a seat as a puisne judge of the provincial supreme court in 1763 and held it until he died on 22 November 1769{'+nWS+'}. '+
 'He was never chief justice \u2014 the Chief Justice Smith of the histories is his son, who wrote the first history of the province.\n\n'+
 'One thing he did should be set down as plainly as the rest. In the disputed Westchester election of 1737 he appeared against the right of Jewish freeholders to vote, '+
 'and argued it for several days against counsel who pleaded the plain words of the franchise law, which excepted nobody, \u201cnot excepting the descendants of Abraham, according to the flesh\u201d. '+
 'He carried it by turning from the law to the Crucifixion, and so harrowed his hearers that one of the members \u201ccried out in agony, begging him to desist\u201d{'+nJews+'}. '+
 'He won, and Jews were barred from voting in the colony.');

/* ---------- THOMAS SMITH AND SUSANNA ODELL ---------- */
const nTS=note('Delafield, printed page 272, note V: \u201cTHOMAS, the youngest son, was born at Newport Pagnell, 18th September, 1675. He survived all of his brothers and his sister, and died in New York 14th November, 1745, '+
 'and was buried at the plantation of his son Thomas, in Smith\u2019s Clove, Orange County, New York. '+
 'Thomas married in England, 13th May, 1696, Susanna, second daughter of Thomas and Christiana Odell, of Northfield Meadows, Buckinghamshire\u2026\u201d and '+
 '\u201cHe sailed from London on the 24th May, 1715, with his wife and three sons, arriving in New York on the 17th of August following, bringing with him if not wealth, at least a considerable fortune.\u201d '+
 'Page 273: \u201c<b>He has the honor of being one of the founders of the First Presbyterian Church in New York.</b> As early as October, 1716, a congregation\u2026 was assembled in the City Hall, and after 1719 in their own building in Wall street, '+
 'a church built upon ground purchased and held in the names of Dr. John Nicoll, Patrick M\u2019Knight, Gilbert Livingston and Thomas Smith. '+
 '<b>In 1722 a part of the congregation, under the leadership of Thomas Smith, withdrew for a short period from the Wall Street congregation, and called the excellent Jonathan Edwards as their pastor. '+
 'During the eight months of his ministry, his home was at the house of Thomas Smith.</b>\u201d '+DEL);

set('TthomasSm','bio','Born at Newport Pagnell on 18 September 1675, the youngest of five brothers, and the one who outlived them all. '+
 'He married Susanna Odell in England on 13 May 1696, sailed from London on 24 May 1715 with his wife and three sons, and reached New York on 17 August \u2014 '+
 'bringing \u201cif not wealth, at least a considerable fortune\u201d, enough to put him at once among the substantial men of the town{'+nTS+'}.\n\n'+
 'Two things were wanting in his new home, teachers for his sons and his own church, and he set about the second himself. He is one of the founders of the First Presbyterian Church in New York, '+
 'which met in the City Hall from October 1716 and from 1719 in its own building in Wall Street, on ground held in four names of which his was one{'+nTS+'}. '+
 'In 1722 he led part of the congregation out of it for a time and called a young minister named Jonathan Edwards \u2014 who for the eight months of that ministry lodged in Thomas Smith\u2019s house{'+nTS+'}.\n\n'+
 'He died in New York on 14 November 1745 and was buried at his son Thomas\u2019s plantation in Smith\u2019s Clove, Orange County{'+nTS+'}.');

const nSO=note('Delafield, printed page 273: \u201cAs old age approached Mr. and Mrs. Smith appear to have longed to return to the mother country and the bright fields of old England. '+
 'With this in view, and intending to purchase an estate near Guilford, <b>Mrs. Smith sailed in the Rebecca, Captain Banks, 7th December, 1728, and landed in England on the 15th of January following. '+
 'At London she was taken ill and died there on the 9th of March, 1729, in the fifty-second year of her age. She was buried in the Church of St. Botolph, Aldersgate.</b> '+
 'Thomas and Susanna Smith had issue <b>four sons</b> and several daughters. 1, William (the judge); 2, Thomas; 3, John; 4, Odell; Elizabeth and Martha\u2026\u201d '+
 'Delafield names his source at page 272: \u201cfrom a note prepared by Chief Justice Wm. Smith, dated 9th December, 1796\u201d \u2014 her grandson, writing sixty-seven years after her death. '+
 'The \u201cfive sons\u201d once given here belongs to the generation above: the same article says \u201cWilliam and Elizabeth Smith had issue five sons and one daughter\u201d, and those are her husband\u2019s parents. '+DEL);

set('TsusOd','dates','c. 1677\u20131729');
set('TsusOd','bio','Second daughter of Thomas and Christiana Odell of Northfield Meadows in Buckinghamshire, where her father held a large estate; she married Thomas Smith on 13 May 1696 and crossed to New York with him in 1715{'+nTS+'}.\n\n'+
 'In old age the Smiths wanted to go home. She sailed in the <i>Rebecca</i>, Captain Banks, on 7 December 1728, meaning to buy an estate near Guildford, and landed in England on 15 January. '+
 'She fell ill in London and died there on 9 March 1729, in the fifty-second year of her age, and was buried at St Botolph\u2019s, Aldersgate{'+nSO+'}. '+
 'Her husband never followed her.\n\n'+
 'This entry used to call her the mother of five sons. She had four \u2014 William the judge, Thomas, John and Odell \u2014 and several daughters{'+nSO+'}. '+
 'The five belongs to her husband\u2019s parents, whose children the same account numbers as five sons and one daughter. '+
 'Her age at death puts her birth in 1677 rather than 1675, and all of this rests on one note written by her grandson in 1796, sixty-seven years after she died.');

PROOF.push(['TjudgeWS','TjudgeWS','likely','Not the Chief Justice, and not the mother of five sons',
 'Two things in this corner of the tree were off by one. The judge was offered the chief justiceship of New York in 1760 by Lieutenant-Governor Colden, on the death of De Lancey, and he declined it; '+
 'he took a seat as an ordinary judge of the provincial supreme court in 1763 and kept it until he died. The Chief Justice Smith of the history books is his son, who also wrote the province\u2019s first history. '+
 'And his mother Susanna Odell was not the mother of five sons but of four \u2014 William, Thomas, John and Odell \u2014 with several daughters. '+
 'The five belongs to the generation above her, whose children the same source counts as five sons and one daughter. '+
 'Her age at death, given as the fifty-second year in March 1729, also moves her birth from 1675 to about 1677.',
 [nWS,nSO]]);

/* validate */
const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
Object.entries(REC).forEach(([k,r])=>{(r.p||[]).forEach(q=>{if(!has(q))bad.push('REC '+k+' -> '+q)});(r.c||[]).forEach(c=>{if(!NOTES[c])bad.push('REC cite '+k+' -> '+c)});if(!r.y||!r.ty)bad.push('REC missing y/ty '+k)});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(/^\d+$/.test(x)&&!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
if(/Mother of five sons/.test(PEOPLE.TsusOd.bio))bad.push('GUARD: old five-sons line still present');
if(PEOPLE.TmargSl.dates!=='c. 1628\u2013c. 1709')bad.push('GUARD: Margarita date not corrected');
if(!/declined it/.test(PEOPLE.TjudgeWS.bio))bad.push('GUARD: chief justice point missing');
['TmargSl','TpieterS','ThendrickB','ThenryB','TjohannaL','TjacobLo','TcorneliaM','TcatalinaB','Tmaturin','TjudgeWS','TthomasSm','TsusOd'].forEach(k=>{
 if(String(PEOPLE[k].bio||'').replace(/\{[^}]+\}/g,'').trim().length<400)bad.push('GUARD: '+k+' still thin')});
console.log('BAD',bad.length);bad.slice(0,12).forEach(b=>console.log('  '+b));
if(bad.length)process.exit(1);

const S=o=>JSON.stringify(o);
let js='const NOTES='+S(NOTES)+';\nconst OTHER='+S(OTHER)+';\n';
js+='const PEOPLE={\n'+Object.entries(PEOPLE).map(([k,v])=>' '+k+':'+S(v)).join(',\n')+'};\n';
js+='const PL='+S(PL)+';\nconst EV='+S(EV)+';\nconst VOY='+S(VOY)+';\nconst REC='+S(REC)+';\n';
js+='const PROOF='+S(PROOF)+';\nconst CONF='+S(CONF)+';\nconst NEXT='+S(NEXT)+';\n';
js+='const STORY='+S(STORY)+';\nconst ORIG='+S(ORIG)+';\nconst DEPTH='+S(DEPTH)+';\n';
js+='if(typeof module!=="undefined")module.exports={NOTES,OTHER,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,ORIG,DEPTH};\n';
fs.writeFileSync('data.js',js);
console.log('people',Object.keys(PEOPLE).length,'| notes',Object.keys(NOTES).length,'|',(js.length/1024).toFixed(0)+'KB');
