/* ==========================================================================
   Quiz complet POO (C++) — 40 de întrebări calibrate pe Test v1, Test v2 și
   Cursurile 1–9 (extrase din concepte_poo_subiecte.md)
   ========================================================================== */

window.POO_QUIZ = [
  // ================= CLUSTER 1: ARHITECTURĂ, RELAȚII & SOLID =================
  {
    id: "q-01",
    conceptId: "POO-06",
    domain: "Arhitectură & SOLID",
    source: "Curs 2, s12–s13 · Test v1/v2 Q1",
    question: "În arhitectura firmei de închirieri auto (Test v2, Q1), un obiect 'Sofer' reține un pointer către mașina închiriată ('Vehicul*'), iar mașina aparține flotei firmei și continuă să existe după ștergerea șoferului. Ce relație modelează această legătură și cum se tratează în destructorul '~Sofer()'?",
    code: null,
    options: [
      "Agregare (weak aggregation) — '~Sofer()' NU trebuie să apeleze 'delete' pe pointerul 'Vehicul*'",
      "Compoziție (strong aggregation) — '~Sofer()' trebuie obligatoriu să apeleze 'delete' pe 'Vehicul*'",
      "Moștenire privată — clasa 'Sofer' preia atributele din 'Vehicul' ca membre private",
      "Compoziție polimorfică — distrugerea șoferului distruge automat vehiculul din flotă"
    ],
    correctIndex: 0,
    explanation: "În agregare (weak aggregation), partea ('Vehicul') are ciclu de viață independent de containerul care o referă temporar ('Sofer'). Dacă '~Sofer()' ar apela 'delete vehiculInchiriat;', ar provoca double-free la distrugerea flotei firmei."
  },
  {
    id: "q-02",
    conceptId: "POO-14",
    domain: "Arhitectură & SOLID",
    source: "Curs 6, s3, s8 · Curs 7, s11 · Test v1/v2 Q1",
    question: "Cum este definită corect o interfață în C++ conform cursului și cum se diferențiază conceptual de o clasă abstractă?",
    code: null,
    options: [
      "Se declară cu cuvântul-cheie 'interface' și poate conține atribute 'protected'",
      "Este o clasă fără atribute, cu toate metodele virtuale pure ('= 0') și destructor virtual, modelând o relație de tip 'SE COMPORTĂ CA' (contract)",
      "Este o clasă cu cel puțin un atribut privat și o singură metodă virtuală, modelând relația 'ESTE UN'",
      "Este o clasă marcată 'final' ale cărei metode sunt toate 'static'"
    ],
    correctIndex: 1,
    explanation: "C++ nu are cuvântul-cheie 'interface'. Conform Curs 6 (s3, s8), interfața se modelează ca o clasă fără atribute și cu toate metodele virtuale pure ('= 0') + destructor virtual, exprimând capabilități/comportament ('SE COMPORTĂ CA') pentru clase potențial eterogene."
  },
  {
    id: "q-03",
    conceptId: "POO-08",
    domain: "Arhitectură & SOLID",
    source: "Curs 4, s4 · Curs 6, s12 · Test v1/v2 Q1",
    question: "Ambele variante de subiect menționează în enunț că sala de fitness / firma auto 'intenționează să își diversifice oferta în viitor'. Ce principiu SOLID vizează direct această cerință și ce impune el?",
    code: null,
    options: [
      "Interface Segregation Principle — interzicerea folosirii claselor abstracte în sistem",
      "Single Responsibility Principle — combinarea tuturor tipurilor de antrenamente într-o singură clasă cu un atribut 'tip'",
      "Open-Closed Principle (OCP) — clasa de sistem lucrează cu abstracția ('Antrenament*' / 'Vehicul*'), fiind deschisă la extindere prin noi subclase fără modificarea codului existent",
      "Liskov Substitution Principle — obligativitatea folosirii 'dynamic_cast' pentru fiecare categorie nouă"
    ],
    correctIndex: 2,
    explanation: "Open-Closed Principle prevede că modulele trebuie să fie deschise spre extensii (adăugarea unei noi clase derivate, ex. 'AntrenamentYoga' sau 'VehiculCatA'), dar închise spre modificări în codul deja existent ('SalaFitness' / 'FirmaInchirieri')."
  },
  {
    id: "q-04",
    conceptId: "POO-07",
    domain: "Arhitectură & SOLID",
    source: "Curs 4, s4, s9 · Test v1/v2 Q1c, Q6",
    question: "Ce se întâmplă la compilarea secvenței de mai jos și de ce?",
    code: "class Antrenament {\npublic:\n  virtual void afiseaza() const = 0;\n  virtual ~Antrenament() = default;\n};\n\nclass AntrenamentCardio : Antrenament {\npublic:\n  void afiseaza() const override {}\n};\n\nint main() {\n  Antrenament* p = new AntrenamentCardio();\n  return 0;\n}",
    options: [
      "Codul compilează și apelează polimorfic 'AntrenamentCardio::afiseaza()'",
      "Eroare de compilare: lipsa specificatorului 'public' la derivare face moștenirea 'private' implicit, blocând upcasting-ul 'Antrenament* p = new AntrenamentCardio()'",
      "Eroare la link-editare deoarece '~Antrenament()' este '= default'",
      "Apare object slicing pe pointerul 'p'"
    ],
    correctIndex: 1,
    explanation: "Pentru 'class', regimul de moștenire implicit în C++ este 'private'! Conform Curs 4 (s9), la moștenirea 'private' sau 'protected' nu este permisă conversia automată a unui pointer derivat la pointerul clasei de bază în cod extern ('main()')."
  },
  {
    id: "q-05",
    conceptId: "POO-02",
    domain: "Arhitectură & SOLID",
    source: "Curs 4, s4 · Test v1/v2 Q1a",
    question: "Dacă o clasă de bază 'Vehicul' are un atribut 'private: int id;', un atribut 'protected: char* marca;' și o metodă 'public: int getId() const;', ce devin acestea într-o clasă derivată prin moștenire 'protected' ('class Special : protected Vehicul')?",
    code: null,
    options: [
      "'id' devine protected, 'marca' rămâne protected, 'getId()' devine protected",
      "'id' rămâne inaccesibil direct în 'Special', iar atât 'marca' cât și 'getId()' devin 'protected' în 'Special'",
      "Toți membrii devin 'private' în 'Special'",
      "'id' este eliminat din memoria obiectului 'Special'"
    ],
    correctIndex: 1,
    explanation: "Conform tabelului de derivare din Curs 4 (s4): membrii 'private' din bază sunt întotdeauna inaccesibili direct în derivată (deși există în memorie), iar la moștenirea 'protected', atât membrii 'protected' cât și cei 'public' din bază devin 'protected' în clasa derivată."
  },
  {
    id: "q-06",
    conceptId: "POO-08",
    domain: "Arhitectură & SOLID",
    source: "Curs 6, s12–s13 · Test v1/v2 Q1",
    question: "Care dintre următoarele afirmații exprimă o consecință directă a principiului Dependency Inversion (DIP) menționată explicit în Cursul 6?",
    code: null,
    options: [
      "Modulele high-level trebuie să includă direct headerele claselor concrete low-level",
      "Nicio clasă nu trebuie derivată dintr-o clasă concretă — atât modulele high-level cât și cele low-level trebuie să depindă de abstractizări",
      "Toate atributele unei clase abstracte trebuie declarate 'public'",
      "Orice clasă din ierarhie trebuie să fie un Singleton"
    ],
    correctIndex: 1,
    explanation: "Curs 6 (s12) subliniază explicit că în DIP atât componentele high-level cât și cele low-level depind de abstractizări (interfețe / clase abstracte), având drept consecință de design faptul că nicio clasă nu ar trebui derivată dintr-o clasă concretă."
  },
  {
    id: "q-07",
    conceptId: "POO-08",
    domain: "Arhitectură & SOLID",
    source: "Curs 7, s3 · Curs 6, s12",
    question: "Conform Design by Contract și Liskov Substitution Principle (Curs 7, s3), ce reguli trebuie respectate la suprascrierea unei metode moștenite într-o clasă derivată?",
    code: null,
    options: [
      "Precondițiile pot fi doar întărite, iar postcondițiile pot fi doar slăbite",
      "Precondițiile pot fi doar slăbite, postcondițiile pot fi doar întărite, iar invarianții trebuie păstrați",
      "Precondițiile și invarianții pot fi eliminați dacă metoda este marcată 'override'",
      "Postcondițiile sunt responsabilitatea exclusivă a apelantului din 'main()'"
    ],
    correctIndex: 1,
    explanation: "Pentru ca un obiect derivat să poată substitui oricând obiectul de bază (LSP), metoda suprascrisă nu are voie să ceară mai mult de la apelant (precondițiile pot fi doar slăbite) și nu are voie să livreze mai puțin (postcondițiile pot fi doar întărite), păstrând invarianții."
  },
  {
    id: "q-08",
    conceptId: "POO-07",
    domain: "Arhitectură & SOLID",
    source: "Curs 5, s8–s9",
    question: "În rezolvarea 'diamond problem' prin moștenire virtuală ('Percutie : virtual public InstrumentMuzical' și 'CuCoarde : virtual public InstrumentMuzical', iar 'Pian : public Percutie, public CuCoarde'), cine este responsabil de apelarea constructorului cu parametri al clasei 'InstrumentMuzical'?",
    code: null,
    options: [
      "Doar prima clasă din lista de derivare ('Percutie')",
      "Ambele clase intermediare ('Percutie' și 'CuCoarde'), iar compilatorul face media valorilor",
      "Constructorul celei mai adânci clase din ierarhie ('Pian'), direct în lista sa de inițializare",
      "O clasă de bază virtuală nu are voie să aibă constructori cu parametri"
    ],
    correctIndex: 2,
    explanation: "În moștenirea virtuală (Curs 5, s9), constructorul celei mai adânci clase ('Pian') este responsabil de construcția bazei virtuale ('InstrumentMuzical(id)'). Dacă 'Pian' nu îl apelează explicit în lista sa ':', compilatorul apelează constructorul default al bazei virtuale, ignorând apelurile din 'Percutie' și 'CuCoarde'."
  },

  // ================= CLUSTER 2: CONSTRUCTORI, RULE OF 3 & OPERATORI =================
  {
    id: "q-09",
    conceptId: "POO-24",
    domain: "Constructori & Operatori",
    source: "Curs 3, s8 · Test v1 Q2 vs. Test v2 Q2",
    question: "Care pereche prezintă declararea CORECTĂ a operatorului de verificare a identității ('operator==') în ambele variante de examen: ca funcție 'friend' (Test v1, Q2) și ca funcție membră (Test v2, Q2)?",
    code: null,
    options: [
      "V1: friend bool operator==(const Clasa& a) const;  |  V2: bool operator==(const Clasa& a, const Clasa& b);",
      "V1: friend bool operator==(const Clasa& a, const Clasa& b);  |  V2: bool operator==(const Clasa& other) const;",
      "V1: friend Clasa& operator==(Clasa& a, Clasa& b);  |  V2: bool operator==(Clasa other);",
      "V1: static bool operator==(const Clasa&, const Clasa&);  |  V2: virtual bool operator==(const Clasa&) = 0;"
    ],
    correctIndex: 1,
    explanation: "Ca funcție 'friend' (nemembră), operatorul binar '==' nu primește 'this', deci are 2 parametri 'const Clasa&' și NU poate avea 'const' la final. Ca funcție membră, operandul stâng este '*this', deci primește 1 singur parametru 'const Clasa&' și este marcat 'const' la final."
  },
  {
    id: "q-10",
    conceptId: "POO-19",
    domain: "Constructori & Operatori",
    source: "Curs 2, s8 · Test v1 Q4",
    question: "Test v1 (Q4) cere implementarea constructorului de copiere ca un constructor care deleagă. Care dintre următoarele implementări este SINGURA validă în C++?",
    code: "// Clasa Forta deriva din Antrenament si are un constructor cu parametri:\n// Forta(const char* denumire, int durata, double greutateMax);",
    options: [
      "Forta::Forta(const Forta& o) : Antrenament(o), Forta(o.denumire, o.durata, o.greutateMax) {}",
      "Forta::Forta(const Forta& o) { Forta(o.denumire, o.durata, o.greutateMax); }",
      "Forta::Forta(const Forta& o) : Forta(o.denumire, o.durata, o.greutateMax) {}",
      "Forta::Forta(const Forta& o) : Forta(o.denumire, o.durata, o.greutateMax), greutateMax(o.greutateMax) {}"
    ],
    correctIndex: 2,
    explanation: "În C++11+, un constructor care deleagă apelează alt constructor al ACELEIAȘI clase în lista de inițializare ': Forta(...)'. Regulă strictă: lista de inițializare NU poate conține simultan și alți inițializatori (nici 'Antrenament(o)', nici atribute)! Iar apelul în corpul '{}' (opțiunea B) creează doar un obiect temporar anonim!"
  },
  {
    id: "q-11",
    conceptId: "POO-23",
    domain: "Constructori & Operatori",
    source: "Curs 3, s9–s10 · Curs 4, s14 · Test v1/v2 Q2",
    question: "De ce trebuie ca 'operator=' să returneze o referință neconstantă ('Clasa&' prin 'return *this;') și să primească parametrul ca 'const Clasa&'?",
    code: null,
    options: [
      "Returnează 'Clasa&' doar pentru a economisi un octet pe stivă, iar 'const' este pur decorativ",
      "'Clasa&' permite înlănțuirea 'a = b = c;' și expresii ca '++(a = b);' fără copii temporare, iar 'const Clasa&' protejează sursa și permite atribuirea din obiecte temporare (prvalue)",
      "Dacă nu returnează 'Clasa&', compilatorul interzice folosirea pointerului 'this' în clasă",
      "Pentru a permite declararea lui 'operator=' ca funcție 'friend'"
    ],
    correctIndex: 1,
    explanation: "Conform Curs 3 (s9): dacă 'operator=' ar returna prin valoare ('Clasa'), '++(oe1 = oe3)' ar incrementa copia temporară în loc de 'oe1' și ar invoca inutil copy constructor-ul; iar dacă parametrul nu ar fi 'const', atribuiri de forma 'oe = OraExacta(0,0,58);' (prvalue) ar da eroare de compilare."
  },
  {
    id: "q-12",
    conceptId: "POO-23",
    domain: "Constructori & Operatori",
    source: "Curs 4, s7, s14 · Test v1/v2 Q2",
    question: "Ce se întâmplă dacă implementezi explicit 'operator=' într-o clasă derivată 'VehiculCatB', dar uiți să apelezi 'Vehicul::operator=(other);' în interiorul lui?",
    code: null,
    options: [
      "Compilatorul apelează oricum automat 'Vehicul::operator=(other)' la începutul funcției",
      "Atributele moștenite din clasa de bază 'Vehicul' NU vor fi copiate/actualizate la atribuirea a două obiecte 'VehiculCatB'",
      "Codul nu compilează fără cuvântul-cheie 'override' pe 'operator='",
      "Se apelează automat constructorul de copiere al clasei 'Vehicul'"
    ],
    correctIndex: 1,
    explanation: "Conform Curs 4 (s7, s14), doar 'operator=' generat AUTOMAT de compilator apelează automat 'operator=' din bază. Dacă îl implementezi manual în derivată, TREBUIE să apelezi explicit 'Vehicul::operator=(other);' (sau '(Vehicul&)(*this) = other;')."
  },
  {
    id: "q-13",
    conceptId: "POO-20",
    domain: "Constructori & Operatori",
    source: "Curs 4, s7, s14 · Curs 5, s7 · Test v2 Q4",
    question: "Pentru implementarea destructorului unei clase derivate 'VehiculCatB' din clasa abstractă 'Vehicul' (Test v2, Q4), care afirmație este CORECTĂ?",
    code: null,
    options: [
      "'~VehiculCatB()' trebuie să elibereze doar resursele dinamice proprii ale lui 'VehiculCatB', fără a apela explicit '~Vehicul()', deoarece compilatorul apelează automat destructorul bazei după cel al derivatei",
      "'~VehiculCatB()' trebuie să apeleze explicit 'Vehicul::~Vehicul();' pe prima linie",
      "'~VehiculCatB()' trebuie să dea 'delete[]' și pe atributele 'protected' alocate în constructorul lui 'Vehicul'",
      "Destructorul clasei de bază se execută înaintea destructorului clasei derivate"
    ],
    correctIndex: 0,
    explanation: "Distrugerea are loc în ordine inversă construcției: întâi se execută '~VehiculCatB()' (care eliberează exclusiv memoria alocată de derivată), iar apoi compilatorul apelează AUTOMAT '~Vehicul()'. Apelul explicit sau dubla eliberare a atributelor bazei provoacă undefined behavior / double-free."
  },
  {
    id: "q-14",
    conceptId: "POO-20",
    domain: "Constructori & Operatori",
    source: "Curs 5, s7 · Curs 6, s3",
    question: "Ce se întâmplă la execuția secvenței 'Vehicul* p = new VehiculCatB(...); delete p;' dacă destructorul '~Vehicul()' din clasa de bază NU este declarat 'virtual'?",
    code: null,
    options: [
      "Se apelează atât '~VehiculCatB()', cât și '~Vehicul()' fără nicio problemă",
      "Se face legare statică după tipul pointerului 'p', apelându-se DOAR '~Vehicul()'; destructorul '~VehiculCatB()' este omis, ducând la memory leak sau undefined behavior",
      "Apare eroare de compilare deoarece 'delete' nu poate fi aplicat pe pointeri",
      "Se eliberează doar pointerul de pe stack, fără niciun destructor"
    ],
    correctIndex: 1,
    explanation: "Curs 5 (s7): 'delete p;' pe un pointer la clasa de bază necesită legare dinamică pentru a apela mai întâi destructorul tipului dinamic ('~VehiculCatB()'). Fără 'virtual ~Vehicul()', se execută doar destructorul bazei!"
  },
  {
    id: "q-15",
    conceptId: "POO-20",
    domain: "Constructori & Operatori",
    source: "Curs 6, s3–s4",
    question: "O interfață declară un destructor virtual pur: 'virtual ~IActivitate() = 0;'. Ce mai este OBLIGATORIU pentru ca programul să treacă de link-editare când distrugem un obiect derivat?",
    code: null,
    options: [
      "Nimic — nicio funcție marcată '= 0' nu are voie să aibă corp în C++",
      "Furnizarea unei definiții pentru destructor în afara clasei: 'IActivitate::~IActivitate() { }'",
      "Marcarea destructorului ca 'friend' în clasele derivate",
      "Declararea destructorului ca 'static'"
    ],
    correctIndex: 1,
    explanation: "Conform Curs 6 (s3–s4), chiar dacă destructorul este declarat virtual pur ('= 0'), compilatorul generează apeluri automate către el din destructorii tuturor claselor derivate. Fără corpul 'IActivitate::~IActivitate() {}', linkerul dă eroare 'undefined reference'!"
  },
  {
    id: "q-16",
    conceptId: "POO-25",
    domain: "Constructori & Operatori",
    source: "Curs 3, s12, s14 · Test v1 Q5 & Test v2 Q5",
    question: "De ce operatorii de inserție ('<<') și extragere ('>>') TREBUIE supraîncărcați ca funcții 'friend' (nemembre) și care este diferența crucială dintre parametrii lor?",
    code: null,
    options: [
      "Pentru că au precedența mai mare decât '::'; ambii primesc al doilea parametru ca 'const T&'",
      "Deoarece operandul din stânga este fluxul ('ostream&' / 'istream&'), nu un obiect al clasei noastre; la '<<' obiectul este 'const T&', iar la '>>' obiectul este 'T&' NEconstant",
      "Deoarece funcțiile membre nu pot returna referințe",
      "Pentru a putea folosi pointerul 'this' asupra obiectului 'cout'"
    ],
    correctIndex: 1,
    explanation: "Dacă 'operator<<' ar fi funcție membră, operandul stâng ar trebui să fie obiectul nostru ('obj << cout'), nu 'cout << obj'! În 'operator<<', obiectul doar se citește ('const T&'), pe când în 'operator>>' obiectul se modifică/populează ('T&' non-const)."
  },
  {
    id: "q-17",
    conceptId: "POO-25",
    domain: "Constructori & Operatori",
    source: "Curs 3, s12 · Test v2 Q5",
    question: "Analizează secvența de mai jos dintr-o tentativă de implementare a 'operator>>' (Test v2, Q5) pentru un vehicul care are atributul 'char* marca;'. Ce defecte critice conține?",
    code: "istream& operator>>(istream& in, const Vehicul& v) {\n  in >> v.marca;\n  return in;\n}",
    options: [
      "Doar faptul că returnează 'istream&' în loc de 'void'",
      "Două defecte majore: (1) 'v' este declarat 'const', deși trebuie modificat; (2) 'in >> v.marca' scrie direct în pointerul 'marca' (posibil NULL sau prea mic) fără buffer temporar, fără 'delete[]' pentru memoria veche și fără 'new char[strlen(buf)+1]'",
      "Niciun defect — 'cin >>' alocă automat memorie pe heap pentru 'char*'",
      "Lipsește cuvântul 'this->marca'"
    ],
    correctIndex: 1,
    explanation: "'cin >>' NU alocă memorie pentru un 'char*'! Dacă 'v.marca' e NULL produce crash (segmentation fault), dacă avea alt șir mai scurt produce buffer overflow, iar dacă realoci fără 'delete[]' faci memory leak. În plus, parametrul trebuie să fie 'Vehicul&' (fără 'const')."
  },
  {
    id: "q-18",
    conceptId: "POO-17",
    domain: "Constructori & Operatori",
    source: "Curs 4, s5 · Test v1/v2 Q3",
    question: "Ce se întâmplă în codul de mai jos la instanțierea 'Derived d(10);'?",
    code: "class Base {\npublic:\n  Base(int x) { cout << \"Base: \" << x << endl; }\n};\n\nclass Derived : public Base {\npublic:\n  Derived(int x) {\n    Base(x);\n    cout << \"Derived\" << endl;\n  }\n};",
    options: [
      "Afișează 'Base: 10' urmat de 'Derived'",
      "Afișează 'Derived' urmat de 'Base: 10'",
      "Eroare de compilare: 'Derived(int x)' nu apelează 'Base(x)' în lista de inițializare, deci compilatorul caută constructorul default 'Base()', care nu există!",
      "Afișează doar 'Base: 10'"
    ],
    correctIndex: 2,
    explanation: "Exemplu clasic din Curs 4 (s5)! Subobiectul 'Base' se construiește ÎNAINTE de intrarea în corpul '{ ... }' al lui 'Derived'. Deoarece lista de inițializare lipsește, compilatorul încearcă să apeleze 'Base()', inexistent. Iar dacă 'Base()' ar fi existat, linia 'Base(x);' din corp ar fi creat doar un al doilea obiect temporar!"
  },
  {
    id: "q-19",
    conceptId: "POO-18",
    domain: "Constructori & Operatori",
    source: "Curs 3, s10 · Curs 1, s15",
    question: "Dată clasa 'Test' cu constructor default, constructor de copiere și 'operator=', ce se apelează pe fiecare din liniile (1) și (2)?",
    code: "Test t1;        // deja construit\nTest t2 = t1;   // (1)\nt1 = t2;        // (2)",
    options: [
      "(1) operator=  |  (2) operator=",
      "(1) constructor default urmat de operator=  |  (2) constructor de copiere",
      "(1) constructorul de copiere  |  (2) operator=",
      "(1) copy elision  |  (2) destructor"
    ],
    correctIndex: 2,
    explanation: "Conform Curs 3 (s10): la linia (1) 'Test t2 = t1;' se CREEAZĂ un obiect nou 't2' pe baza lui 't1', deci se apelează constructorul de copiere (exact ca 'Test t2(t1);'). La linia (2) ambele obiecte există deja, deci se apelează 'operator='."
  },
  {
    id: "q-20",
    conceptId: "POO-16",
    domain: "Constructori & Operatori",
    source: "Curs 2, s3 · Curs 3, s14",
    question: "Conform 'Rule of 3' și regulilor pentru '= default' / '= delete', care afirmație este ADEVĂRATĂ?",
    code: null,
    options: [
      "Dacă o clasă nu are niciun pointer, trebuie obligatoriu să implementăm manual destructorul",
      "Dacă definim 'Mediu(int)' și 'Mediu(float) = delete;', apelul 'Mediu m(10.5f);' va converti tacit float la int fără eroare",
      "Într-o clasă cu atribute pointer (resurse pe heap), trebuie implementați explicit toți trei: constructorul de copiere, operatorul de atribuire și destructorul; iar '= delete' poate interzice conversii implicite nedorite",
      "'= delete' poate fi folosit exclusiv pe destructor"
    ],
    correctIndex: 2,
    explanation: "Curs 3 (s14) definește Rule of 3 pentru clasele cu atribute pointer, iar Curs 2 (s3) arată exact cum 'Mediu(float) = delete;' oprește conversia implicită float → int la apelul constructorului 'Mediu(int)'."
  },
  {
    id: "q-21",
    conceptId: "POO-21",
    domain: "Constructori & Operatori",
    source: "Curs 2, s10 · Curs 4, s7",
    question: "Care dintre următoarele proprietăți descrie CORECT relația 'friend' în C++?",
    code: null,
    options: [
      "Este tranzitivă, reciprocă și se moștenește în clasele derivate",
      "Nu este membră a clasei, nu poate folosi pointerul 'this', nu este reciprocă, nu este tranzitivă și NU se moștenește",
      "Are acces doar la membrii 'protected', nu și la cei 'private'",
      "Se apelează obligatoriu prin operatorul punct pe un obiect ('obj.functieFriend()')"
    ],
    correctIndex: 1,
    explanation: "Curs 2 (s10) și Curs 4 (s7): o funcție 'friend' nu aparține clasei (nu are 'this'), are acces la membrii 'private', 'protected' și 'public', iar relația 'friend' nu este nici reciprocă, nici tranzitivă și nici moștenită."
  },
  {
    id: "q-22",
    conceptId: "POO-22",
    domain: "Constructori & Operatori",
    source: "Curs 3, s3–s4, s7",
    question: "Care dintre următorii operatori NU poate fi supradefinit în C++, și cum se distinge forma postfixată 'x++' de cea prefixată '++x'?",
    code: null,
    options: [
      "'[]' nu poate fi supradefinit; 'x++' primește un parametru 'double'",
      "'::' (și '.', '.*', '?:', 'sizeof') nu pot fi supradefiniți; forma postfixată 'x++' primește un parametru dummy 'int' și returnează copia valorii de dinaintea incrementării",
      "'->' nu poate fi supradefinit; '++x' primește un parametru 'int'",
      "'new' nu poate fi supradefinit; ambele forme '++' au aceeași semnătură"
    ],
    correctIndex: 1,
    explanation: "Conform tabelului din Curs 3 (s3, s7): '::', '.', '.*', '?:' și 'sizeof' nu pot fi supradefiniți. La incrementare: 'T& operator++()' este forma prefixată (++x), iar 'const T operator++(int)' este forma postfixată (x++)."
  },
  {
    id: "q-23",
    conceptId: "POO-24",
    domain: "Constructori & Operatori",
    source: "Curs 3, s8, s11 · Test v1/v2 Q2",
    question: "Cum se compară corect două atribute șir de caractere alocate dinamic ('char* denumire') în interiorul lui 'operator=='?",
    code: null,
    options: [
      "if (a.denumire == b.denumire)",
      "Verificând cazurile în care pointerii sunt NULL, apoi folosind 'strcmp(a.denumire, b.denumire) == 0'",
      "Folosind '*a.denumire == *b.denumire'",
      "Folosind 'sizeof(a.denumire) == sizeof(b.denumire)'"
    ],
    correctIndex: 1,
    explanation: "'a.denumire == b.denumire' compară doar adresele de memorie (care la deep copy sunt diferite chiar pentru același text!), '*a.denumire' compară doar primul caracter, iar 'sizeof(char*)' returnează mereu dimensiunea unui pointer (4/8 bytes). 'strcmp' (cu gardă la NULL) compară conținutul șirurilor."
  },
  {
    id: "q-24",
    conceptId: "POO-17",
    domain: "Constructori & Operatori",
    source: "Curs 2, s8",
    question: "Pentru care dintre următoarele tipuri de atribute ale unei clase este OBLIGATORIE inițializarea în lista de inițializare a constructorului (nu prin atribuire în corpul '{ }')?",
    code: null,
    options: [
      "Atribute de tip 'int' și 'double'",
      "Atribute 'char*' alocate pe heap",
      "Atribute declarate 'const' (nestatice) și atribute de tip referință ('T&')",
      "Atribute declarate 'static int'"
    ],
    correctIndex: 2,
    explanation: "Conform Curs 2 (s8), constantele nestatice ('const int id;') și referințele ('IEngine& eng;') nu pot exista neinițializate până la intrarea în corpul constructorului și nu li se poate atribui ulterior o valoare, deci TREBUIE inițializate în lista ':'."
  },

  // ================= CLUSTER 3: POLIMORFISM DINAMIC & VTABLE =================
  {
    id: "q-25",
    conceptId: "POO-10",
    domain: "Polimorfism & VTABLE",
    source: "Curs 5, s2–s4 · Test v1/v2 Q6",
    question: "Care sunt condițiile cumulative OBLIGATORII în C++ pentru ca un apel de metodă să fie rezolvat prin legare dinamică (late binding, la runtime)?",
    code: null,
    options: [
      "Metoda să fie 'public' și clasa să aibă constructor default",
      "Metoda să fie declarată 'virtual' în clasa de bază ȘI apelul să fie realizat prin intermediul unui pointer sau al unei referințe",
      "Apelul să se facă pe un obiect transmis prin valoare într-o funcție",
      "Metoda să aibă parametri diferiți în clasa derivată față de clasa de bază"
    ],
    correctIndex: 1,
    explanation: "Curs 5 (s4): spre deosebire de Java (unde late binding e implicit), în C++ late binding are loc DOAR când funcția este virtuală în ierarhie ȘI este invocată printr-un pointer ('ptr->f()') sau o referință ('ref.f()'). Apelul direct pe un obiect face legare statică."
  },
  {
    id: "q-26",
    conceptId: "POO-11",
    domain: "Polimorfism & VTABLE",
    source: "Curs 5, s5–s6 · Test v1/v2 Q6",
    question: "Cum sunt organizate VTABLE și VPTR în memorie într-o ierarhie de clase cu funcții virtuale?",
    code: null,
    options: [
      "Fiecare obiect conține propriul său VTABLE complet copiat pe stivă",
      "Există un singur VTABLE global pentru toate clasele din program și niciun pointer în obiecte",
      "Compilatorul generează câte un VTABLE per clasă polimorfică (împărțit de toate instanțele acelei clase), iar fiecare obiect conține un pointer ascuns VPTR moștenit în zona de bază, setat în constructor către VTABLE-ul clasei sale",
      "VPTR există doar în metodele declarate 'static'"
    ],
    correctIndex: 2,
    explanation: "Conform Curs 5 (s5): fiecare clasă polimorfică are propriul tabel VTABLE cu adresele funcțiilor virtuale, iar fiecare obiect are un pointer '__vptr' în subobiectul de bază — motivul pentru care 'Base* ptr = &derived;' găsește '__vptr' și ajunge la 'VTABLE Derived'!"
  },
  {
    id: "q-27",
    conceptId: "POO-12",
    domain: "Polimorfism & VTABLE",
    source: "Curs 4, s8 · Curs 5, s4",
    question: "Ce se întâmplă în secvența de mai jos (inspirată direct din Curs 4, s8)?",
    code: "class Percutie {\npublic:\n  void afiseazaInfo() { cout << \"baza\"; }\n  void afiseazaInfo(char c) { cout << c; }\n};\n\nclass Toba : public Percutie {\npublic:\n  void afiseazaInfo() { cout << \"toba\"; }\n};\n\nint main() {\n  Toba t;\n  t.afiseazaInfo('d');\n}",
    options: [
      "Afișează caracterul 'd' apelând 'Percutie::afiseazaInfo(char)'",
      "Afișează 'toba'",
      "Eroare de compilare ('no matching function'): redefinirea 'afiseazaInfo()' în 'Toba' produce name hiding și ascunde TOATE funcțiile cu numele 'afiseazaInfo' din 'Percutie'!",
      "Eroare la runtime (bad_cast)"
    ],
    correctIndex: 2,
    explanation: "Name lookup se oprește în scope-ul clasei 'Toba' imediat ce găsește numele 'afiseazaInfo', ascunzând overload-ul 'afiseazaInfo(char)' din 'Percutie'! Pentru a-l apela ar trebui scris 't.Percutie::afiseazaInfo(\\'d\\');'."
  },
  {
    id: "q-28",
    conceptId: "POO-15",
    domain: "Polimorfism & VTABLE",
    source: "Curs 6, s4–s5 · Test v1/v2 Q6",
    question: "Fie 'Vehicul' clasa de bază abstractă (care declară 'virtual double calculeazaTarif() const = 0;') și 'VehiculCatB' clasa derivată concretă (care suprascrie 'calculeazaTarif()' și adaugă metoda nouă ne-virtuală 'bool estePotrivitFamilie() const'). Ce se întâmplă în codul următor?",
    code: "Vehicul* v = new VehiculCatB(\"VW\", \"B-10-AA\", 5, \"Break\");\ndouble t = v->calculeazaTarif();       // (1)\nbool fam = v->estePotrivitFamilie();   // (2)",
    options: [
      "Ambele linii (1) și (2) compilează și se execută prin late binding",
      "Linia (1) funcționează polimorfic, dar linia (2) dă EROARE DE COMPILARE deoarece compilatorul verifică existența metodei pe tipul static al pointerului ('Vehicul*'), iar 'Vehicul' nu are membrul 'estePotrivitFamilie'",
      "Linia (1) dă eroare deoarece 'Vehicul' este clasă abstractă",
      "Linia (2) returnează 'false' implicit"
    ],
    correctIndex: 1,
    explanation: "Exact ca în exercițiul 'găsiți erorile' din Curs 6 (s5, 'v[1]->volum()') și Curs 5 (s7, 'vector[0]->function3()'): legalitatea apelului se verifică la compilare pe baza TIPULUI STATIC ('Vehicul*'). La Q6 trebuie apelată o metodă SUPRASCRISĂ (deci prezentă în bază)!"
  },
  {
    id: "q-29",
    conceptId: "POO-10",
    domain: "Polimorfism & VTABLE",
    source: "Curs 5, s7",
    question: "De ce NU pot fi constructorii și metodele 'static' declarate 'virtual' în C++?",
    code: null,
    options: [
      "Doar dintr-o limitare sintactică arbitrară eliminată în C++20",
      "Constructorul nu poate fi virtual deoarece VPTR nu este încă inițializat înainte ca obiectul să fie construit (catch-22), iar metodele 'static' nu primesc pointerul 'this' și nu au acces la VPTR",
      "Deoarece constructorii returnează 'void*' și metodele statice sunt automat 'inline'",
      "Constructorii POT fi virtuali dacă clasa este abstractă"
    ],
    correctIndex: 1,
    explanation: "Curs 5 (s7) explică ambele motive: apelul virtual folosește 'this->__vptr', ori metodele statice nu au 'this', iar în momentul apelului constructorului obiectul (și implicit '__vptr'-ul său) abia acum se creează!"
  },
  {
    id: "q-30",
    conceptId: "POO-15",
    domain: "Polimorfism & VTABLE",
    source: "Curs 4, s4, s9, s15",
    question: "Ce este 'object slicing' și în care dintre secvențele de mai jos se produce?",
    code: null,
    options: [
      "Apare la 'Persoana* p = new Angajat(...);' și șterge jumătate din heap",
      "Apare la atribuirea/transmiterea prin valoare 'Persoana p = angajat;' — partea specifică clasei derivate ('Angajat') este trunchiată/pierdută, rămânând doar subobiectul 'Persoana'",
      "Apare la folosirea 'delete[]' pe un vector de int",
      "Este optimizarea compilatorului numită și copy elision"
    ],
    correctIndex: 1,
    explanation: "Când copiezi un obiect derivat prin valoare într-un obiect de tip bază ('p = angajat'), în 'p' există spațiu doar pentru atributele lui 'Persoana'; câmpurile suplimentare din 'Angajat' se pierd (object slicing — Curs 4, s4, s9, s15)."
  },
  {
    id: "q-31",
    conceptId: "POO-12",
    domain: "Polimorfism & VTABLE",
    source: "Curs 5, s11",
    question: "Ce rol are specificatorul 'override' în declarația 'double arie() const override;' dintr-o clasă derivată?",
    code: null,
    options: [
      "Transformă o metodă ne-virtuală din clasa de bază într-una virtuală",
      "Este opțional, dar cere compilatorului să verifice că metoda suprascrie exact o metodă 'virtual' cu aceeași semnătură din clasa de bază, generând eroare de compilare dacă semnătura diferă accidental",
      "Împiedică alte clase derivate să mai suprascrie metoda 'arie()'",
      "Permite suprascrierea operatorilor '<<' și '>>'"
    ],
    correctIndex: 1,
    explanation: "Conform Curs 5 (s11), fără 'override', o mică diferență de semnătură (ex. 'double' vs 'int' sau uitarea lui 'const') ar crea tăcut o funcție nouă (name hiding) în loc să suprascrie funcția virtuală din bază. Oprirea suprascrierii ulterioare o face 'final', nu 'override'."
  },
  {
    id: "q-32",
    conceptId: "POO-13",
    domain: "Polimorfism & VTABLE",
    source: "Curs 6, s2–s3 · Test v1/v2 Q1, Q2, Q6",
    question: "Dacă clasa abstractă 'Antrenament' are două metode virtuale pure ('calculeazaCalorii() = 0' și 'getTip() = 0'), iar clasa derivată 'AntrenamentCardio' implementează doar 'calculeazaCalorii()', ce se întâmplă la 'new AntrenamentCardio()'?",
    code: null,
    options: [
      "Se creează obiectul, iar 'getTip()' returnează automat NULL",
      "Eroare de compilare: deoarece nu a implementat TOATE metodele virtuale pure moștenite, 'AntrenamentCardio' rămâne tot o clasă abstractă și nu poate fi instanțiată!",
      "Aruncă 'std::bad_alloc' la runtime",
      "Compilatorul generează '= default' pentru 'getTip()'"
    ],
    correctIndex: 1,
    explanation: "Curs 6 (s2–s3, exemplul cu 'FigGeom' → 'Punct' → 'Cerc'): o clasă derivată rămâne abstractă până când absolut toate metodele virtuale pure moștenite primesc o implementare concretă."
  },

  // ================= CLUSTER 4: EXCEPȚII, MEMORIE & C++ AVANSAT =================
  {
    id: "q-33",
    conceptId: "POO-26",
    domain: "Excepții & C++ Avansat",
    source: "Curs 7, s4–s7 · Test v1/v2 Q7",
    question: "În Test v1 (Q7), un antrenor nu poate avea mai mult de 2 antrenamente, altfel se aruncă o excepție. Care este modul CORECT de aruncare în metodă și de prindere în 'main()'?",
    code: null,
    options: [
      "throw new runtime_error(\"Limita!\");  și  catch (runtime_error e)",
      "throw std::runtime_error(\"Limita depasita!\");  și  catch (const std::exception& e) { cerr << e.what(); }",
      "assert(nr < 2);  prins cu  catch (assert_error& e)",
      "return -1;  prins automat de blocul 'catch'"
    ],
    correctIndex: 1,
    explanation: "În C++, excepțiile se aruncă prin valoare ('throw std::runtime_error(\"...\");') și se prind prin referință constantă ('catch (const std::exception& e)') pentru a evita atât memory leaks pe heap ('throw new ...'), cât și object slicing ('catch (exception e)'). 'assert()' oprește programul și nu aruncă excepții C++."
  },
  {
    id: "q-34",
    conceptId: "POO-26",
    domain: "Excepții & C++ Avansat",
    source: "Curs 7, s5",
    question: "Ce se întâmplă cu obiectele create înainte de apariția unei excepții atunci când 'throw' întrerupe execuția unei funcții (stack unwinding)?",
    code: "void proceseaza() {\n  AntrenamentCardio localObj(\"Spin\", 45, 160, \"Bike\");\n  AntrenamentCardio* heapObj = new AntrenamentCardio(\"Run\", 30, 150, \"Banda\");\n  throw std::runtime_error(\"Eroare!\");\n  delete heapObj;\n}",
    options: [
      "Atât 'localObj' cât și 'heapObj' sunt distruse automat",
      "Niciun destructor nu mai este apelat când se aruncă o excepție",
      "Destructorul lui 'localObj' (de pe stack) este apelat AUTOMAT, dar 'heapObj' (alocat cu 'new' pe heap) NU este eliberat automat, producând memory leak!",
      "Doar 'heapObj' este eliberat automat de garbage collector"
    ],
    correctIndex: 2,
    explanation: "Curs 7 (s5): la aruncarea unei excepții, C++ garantează apelarea destructorilor pentru toate obiectele locale de pe STACK (stack unwinding). În schimb, linia 'delete heapObj;' de după 'throw' nu mai este atinsă niciodată, deci memoria de pe heap rămâne neeliberată dacă nu e gestionată RAII."
  },
  {
    id: "q-35",
    conceptId: "POO-26",
    domain: "Excepții & C++ Avansat",
    source: "Curs 7, s3–s4, s6",
    question: "Când este indicat să folosim 'assert()' și când este indicat mecanismul 'try / throw / catch' conform Cursului 7?",
    code: null,
    options: [
      "'assert()' se folosește în producție pentru validarea parolei introduse de utilizator",
      "'assert()' vizează erorile INTERNE de programare (bugs / încălcări de contract) care opresc execuția imediat, în timp ce 'try/throw/catch' gestionează erori EXTERNE / situații de runtime ce pot fi propagate și recuperate la alt nivel",
      "Sunt complet echivalente; 'assert(cond)' aruncă 'std::invalid_argument'",
      "'try/catch' poate prinde împărțirea hardware la zero și segmentation fault pe orice compilator C++ standard"
    ],
    correctIndex: 1,
    explanation: "Curs 7 (s4, s6): erorile interne din cod (bugs) nu pot fi amânate și se verifică cu 'assert()'; erorile externe (conexiune senzor eșuată, input utilizator, depășirea limitei de închirieri/antrenamente) se tratează cu 'try / throw / catch' (defensive programming)."
  },
  {
    id: "q-36",
    conceptId: "POO-26",
    domain: "Excepții & C++ Avansat",
    source: "Curs 7, s7",
    question: "Ce semnătură are metoda suprascrisă dintr-o clasă de excepție custom derivată din 'std::exception' (Curs 7, s7) și ce promite calificatorul 'noexcept'?",
    code: null,
    options: [
      "string message() virtual; — 'noexcept' ignoră toate erorile din main()",
      "const char* what() const noexcept override — 'noexcept' garantează compilatorului că metoda 'what()' nu va arunca ea însăși nicio excepție",
      "void what(ostream&) friend — 'noexcept' dezactivează stack unwinding",
      "char* getError() static noexcept"
    ],
    correctIndex: 1,
    explanation: "În 'std::exception', metoda standard este 'virtual const char* what() const noexcept'. Aruncarea unei noi excepții chiar în timp ce se interoghează o excepție activă ar duce la 'std::terminate()', de aceea 'what()' este marcată 'noexcept'."
  },
  {
    id: "q-37",
    conceptId: "POO-27",
    domain: "Excepții & C++ Avansat",
    source: "Curs 8, s3",
    question: "Cum se comportă 'dynamic_cast' atunci când conversia downcasting (de la 'Base*' / 'Base&' către 'Derived*' / 'Derived&') NU poate fi realizată la runtime deoarece obiectul real este de alt tip?",
    code: null,
    options: [
      "Returnează 'NULL' atât pentru pointeri, cât și pentru referințe",
      "Nu verifică nimic la runtime, comportându-se identic cu 'static_cast'",
      "Pentru pointeri returnează 'NULL', iar pentru referințe (neexistând referință nulă!) aruncă o excepție ('std::bad_cast', derivată din 'std::exception')",
      "Oprește compilarea programului"
    ],
    correctIndex: 2,
    explanation: "Conform Curs 8 (s3): 'dynamic_cast' necesită tipuri polimorfice (cel puțin o metodă virtuală) și verifică la runtime tipul dinamic; la eșec evaluează expresia la 'NULL' pentru pointeri și aruncă 'std::bad_cast' pentru referințe."
  },
  {
    id: "q-38",
    conceptId: "POO-03",
    domain: "Fundamente & Memorie",
    source: "Curs 1, s10–s11 · Curs 2, s2",
    question: "Care dintre instrucțiunile din 'main()' produce EROARE DE COMPILARE?",
    code: "class Senzor {\n  double val = 0;\npublic:\n  double citeste() const { return val; }\n  void calibreaza(double v) { val = v; }\n};\n\nint main() {\n  const Senzor s;\n  double a = s.citeste();   // (1)\n  s.calibreaza(10.5);       // (2)\n}",
    options: [
      "Linia (1), deoarece un obiect 'const' nu poate apela nicio metodă",
      "Linia (2), deoarece pe un obiect declarat 'const' pot fi apelate EXCLUSIV funcții membre marcate 'const'",
      "Ambele linii (1) și (2), deoarece 'const Senzor s;' nu are constructor explicit",
      "Niciuna; ambele linii sunt valide"
    ],
    correctIndex: 1,
    explanation: "Curs 2 (s2, exemplul cu 'const Mediu bazic;'): obiectul 's' fiind constant, compilatorul interzice apelarea oricărei metode care nu garantează prin calificatorul 'const' că nu modifică starea obiectului."
  },
  {
    id: "q-39",
    conceptId: "POO-05",
    domain: "Fundamente & Memorie",
    source: "Curs 2, s4–s6",
    question: "Care afirmație despre atributele și metodele 'static' ale unei clase C++ este ADEVĂRATĂ conform Cursului 2?",
    code: null,
    options: [
      "Fiecare obiect instanțiat primește propria copie a atributului 'static' pe stack",
      "Metodele 'static' pot fi marcate atât 'const', cât și 'virtual'",
      "Atributele 'static' există într-o singură copie per clasă (în BSS/Data, cu durata de viață a programului), iar metodele 'static' se pot apela prin 'Clasa::metoda()' chiar înainte de instanțierea vreunui obiect și NU pot folosi 'this'",
      "Un atribut 'static int cnt = 0;' (fără 'inline' sau 'constexpr') se definește direct în clasă în C++98 fără definire în exterior"
    ],
    correctIndex: 2,
    explanation: "Curs 2 (s4–s6): membrii statici aparțin clasei, nu instanțelor individuale. Metodele statice accesează doar membri statici, nu au pointer 'this', nu pot fi 'const' (nu operează pe un obiect) și nu pot fi 'virtual'. Începând cu C++17, 'inline static' permite definirea lor direct în header."
  },
  {
    id: "q-40",
    conceptId: "POO-27",
    domain: "Excepții & C++ Avansat",
    source: "Curs 8, s7, s9 · Curs 9, s7",
    question: "Care dintre următoarele afirmații despre template-uri (Curs 8) și pattern-ul Prototype (Curs 9) este CORECTĂ?",
    code: null,
    options: [
      "Funcțiile template pot fi declarate 'virtual' în interfețe",
      "La apelurile 'f<int>(1); f<int>(2); f<double>(1.1);' ale unei funcții template cu 'static int i = 10; i += x;', specializările 'f<int>' și 'f<double>' împart aceeași variabilă statică 'i'",
      "Nu se pot crea funcții virtuale template (template-urile au legare statică la compilare, iar fiecare specializare 'f<int>' vs 'f<double>' are propria variabilă statică!); pentru copiere polimorfică la runtime se folosește metoda virtuală 'clone()' (Prototype)",
      "Constructorul de copiere este polimorfic la runtime"
    ],
    correctIndex: 2,
    explanation: "Curs 8 (s7, s9) arată că template-urile se instanțiază la compilare (f<int> afișează 11 apoi 13, iar f<double> pornește de la propriul i=10 și afișează 11!) și nu pot fi virtuale. Iar Curs 9 (s7) arată că 'b->clone()' realizează copierea polimorfică a întregului obiect derivat, spre deosebire de copy constructor care este static."
  }
];
