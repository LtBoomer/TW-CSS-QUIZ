/* ==========================================================================
   Flashcards exhaustive POO (C++) — Extrase integral din concepte_poo_subiecte.md
   Acoperă POO-01 .. POO-27 + toți termenii tehnici și conexiunile din Secțiunile 0–5
   ========================================================================== */

window.POO_FLASHCARDS = [
  // ================= DOMENIUL A: FUNDAMENTE & MEMORIE =================
  {
    id: "fc-01",
    conceptId: "POO-01",
    category: "Fundamente & Memorie",
    term: "Clasă (Interfață vs. Implementare)",
    source: "Curs 1, s7–s8 · V1/V2 Q1, Q2, Q3",
    prompt: "Ce este o clasă în C++ și care este diferența dintre declararea (interfața) și implementarea ei?",
    definition: "Clasa este o matriță (tip de date definit de programator) pentru crearea obiectelor, grupând datele (atribute) și comportamentele (metode).",
    points: [
      "Interfața clasei = declararea atributelor și prototipurilor metodelor în blocul class X { ... }; (cerută la Q2).",
      "Implementarea clasei = definirea corpurilor metodelor (uzual în afara clasei folosind operatorul de rezoluție Clasa::metoda()).",
      "Recomandare curs: o singură responsabilitate (SRP), max ~5 metode publice, metode scurte (max ~15 instrucțiuni)."
    ],
    code: "class Mediu {\n  float temp; // atribut privat implicit\npublic:\n  void schimbaTemp(float newTemp); // declarare\n};\nvoid Mediu::schimbaTemp(float newTemp) { temp = newTemp; } // implementare",
    trap: "Nu confunda declararea completă a clasei (Q2 — prototipuri terminate cu ';') cu implementarea metodelor (Q3/Q4)!"
  },
  {
    id: "fc-02",
    conceptId: "POO-01",
    category: "Fundamente & Memorie",
    term: "Obiect & Mesaje în POO",
    source: "Curs 1, s4, s7–s8 · V1/V2 Q1, Q3",
    prompt: "Ce reprezintă un obiect în POO și cum comunică obiectele între ele?",
    definition: "Obiectul este o instanță concretă (variabilă) a unei clase — o entitate autonomă definită de responsabilități care își execută singură transformările asupra propriilor date.",
    points: [
      "Obiectele comunică prin mesaje (apeluri de metode prin '.' sau '->'), eliminând controlul centralizat procedural.",
      "Tipuri de mesaje: imperative (produc schimbări de stare), informative și interogatorii (cereri care returnează valori/obiecte).",
      "La apelul unei metode, obiectul își transmite implicit adresa prin pointerul ascuns 'this'."
    ],
    code: "Mediu m;              // instantiere obiect pe stack\nm.schimbaTemp(27.1f); // mesaj imperativ\nfloat t = m.aflaTemp(); // mesaj interogatoriu",
    trap: "Transformările asupra datelor trebuie făcute de obiectul însuși (autonomie), nu de proceduri externe care îi modifică direct atributele."
  },
  {
    id: "fc-03",
    conceptId: "POO-01",
    category: "Fundamente & Memorie",
    term: "Încapsulare (Encapsulation)",
    source: "Curs 1, s4, s7 · V1/V2 Q1, Q2",
    prompt: "Ce presupune principiul încapsulării în POO?",
    definition: "Încapsularea reprezintă gruparea datelor împreună cu metodele care operează asupra lor într-o clasă, dublată de restrângerea vizibilității datelor și ascunderea detaliilor de implementare.",
    points: [
      "Atributele sunt păstrate private sau protected, nefiind accesibile direct din exteriorul ierarhiei.",
      "Accesul controlat și validările se realizează prin metode publice (protocolul obiectului).",
      "Reduce propagarea modificărilor în restul codului și protejează invarianții obiectului."
    ],
    code: "class Cont {\nprivate:\n  double sold = 0; // ascuns fata de exterior\npublic:\n  void depune(double s) { if (s > 0) sold += s; }\n};",
    trap: "Declararea atributelor ca 'public' sau expunerea lor necontrolată prin getters/setters banali pentru date sensibile compromite încapsularea."
  },
  {
    id: "fc-04",
    conceptId: "POO-01",
    category: "Fundamente & Memorie",
    term: "Abstractizare (Abstraction)",
    source: "Curs 1, s4 · Curs 6, s2–s8 · V1/V2 Q1",
    prompt: "Cum gestionează abstractizarea complexitatea unui sistem orientat pe obiecte?",
    definition: "Abstractizarea pune accentul pe CE face o entitate în domeniul problemei (contractul/comportamentul esențial), separându-l de CUM este implementată tehnic.",
    points: [
      "Mută gândirea programatorului din spațiul soluției (mașină/implementare) în spațiul problemei (modelarea domeniului).",
      "Se concretizează în C++ prin clase abstracte (generalizare de tip — 'ESTE UN') și interfețe (ascunderea tipului în spatele comportamentului — 'SE COMPORTĂ CA')."
    ],
    code: "class IActivitate {\npublic:\n  virtual double calculeazaCalorii() const = 0; // CE face, nu CUM\n  virtual ~IActivitate() = default;\n};",
    trap: "Abstractizarea ≠ Încapsularea: abstractizarea este o decizie de modelare (ce expunem conceptual), iar încapsularea este mecanismul de protecție și grupare."
  },
  {
    id: "fc-05",
    conceptId: "POO-01",
    category: "Fundamente & Memorie",
    term: "Pure OOP vs. C++ & struct vs. class",
    source: "Curs 1, s5, s7–s8",
    prompt: "De ce C++ NU este un limbaj 'pure OOP' și care este diferența dintre struct și class în C++?",
    definition: "Într-un limbaj pure OOP (ex. Smalltalk) absolut totul este obiect; C++ este un limbaj hibrid (multi-paradigmă) care păstrează compatibilitatea și performanța C.",
    points: [
      "În C++ există tipuri primitive non-obiect (int, float, char), structuri de control și scope global / variabile globale.",
      "În C++, 'struct' poate avea metode și constructori exact ca 'class', și nu mai necesită cuvântul 'struct' la declararea variabilelor.",
      "Singura diferență tehnică: în 'struct' membrii și moștenirea sunt implicit 'public', iar în 'class' sunt implicit 'private'."
    ],
    code: "struct S { int x; }; // x este public implicit\nclass  C { int x; }; // x este private implicit",
    trap: "Dacă uiți 'public:' în class sau 'public' la derivare (class D : B), totul devine 'private' implicit!"
  },
  {
    id: "fc-06",
    conceptId: "POO-02",
    category: "Fundamente & Memorie",
    term: "Modificatori de vizibilitate: private, protected, public",
    source: "Curs 1, s7 · Curs 4, s4 · V1/V2 Q1a, Q1b, Q2",
    prompt: "Unde sunt accesibili membrii declarați private, protected și public?",
    definition: "Modificatorii de acces controlează vizibilitatea atributelor și metodelor în interiorul clasei, în clasele derivate și în codul extern.",
    points: [
      "private: accesibil DOAR în interiorul aceleiași clase (și pentru funcții/clase friend); inaccesibil în clase derivate și în exterior.",
      "protected: accesibil în interiorul clasei și în clasele derivate; inaccesibil din exteriorul ierarhiei.",
      "public: accesibil de oriunde (clasă, derivate, exterior)."
    ],
    code: "class Baza {\nprivate:   int secret;   // doar in Baza (+ friend)\nprotected: int mostenit; // in Baza si in Derivate\npublic:    int deschis;  // oriunde in program\n};",
    trap: "Membrii 'private' ai bazei există fizic în memoria obiectului derivat, dar NU pot fi accesați direct în metodele clasei derivate!"
  },
  {
    id: "fc-07",
    conceptId: "POO-03",
    category: "Fundamente & Memorie",
    term: "Tipul Referință (T&)",
    source: "Curs 1, s10 · Curs 2, s7 · V1/V2 Q2–Q7",
    prompt: "Ce este o referință în C++ și ce reguli stricte i se aplică?",
    definition: "Referința (T&) este un alias (nume alternativ) pentru o variabilă deja existentă în memorie, având exact aceeași adresă cu aceasta.",
    points: [
      "Obligatoriu inițializată la declarare ('int &ref;' fără inițializare dă eroare de compilare).",
      "Nu poate fi NULL și nu poate fi reorientată ulterior către altă variabilă ('ref = z;' modifică valoarea variabilei originale!).",
      "În declarări '&' înseamnă referință; în expresii '&x' înseamnă adresa variabilei."
    ],
    code: "int x = 3, z = 9;\nint& ref = x; // alias pentru x (&ref == &x)\nref = z;      // x devine 9 (ref ramane legata tot de x!)",
    trap: "Funcțiile 'int f(int a)' și 'int f(int& a)' NU pot coexista (eroare de ambiguitate la compilare pentru apelul f(x))."
  },
  {
    id: "fc-08",
    conceptId: "POO-03",
    category: "Fundamente & Memorie",
    term: "Pointer constant vs. Pointer la constantă",
    source: "Curs 1, s10",
    prompt: "Care este diferența dintre 'int* const' și 'const int*' (sau 'int const*')?",
    definition: "Poziția lui 'const' față de '*' stabilește dacă este protejată adresa stocată în pointer sau valoarea de la acea adresă.",
    points: [
      "Pointer constant ('int* const cPtr = &x;'): adresa către care pointează NU poate fi schimbată, dar valoarea (*cPtr) poate fi modificată.",
      "Pointer la o constantă ('const int* ptr2C = &x;' sau 'int const* ptr2C;'): valoarea (*ptr2C) NU poate fi modificată prin pointer, dar pointerul poate pointa ulterior la altă adresă."
    ],
    code: "int a = 1, b = 2;\nint* const cPtr = &a;   // *cPtr = 5 (OK); cPtr = &b (EROARE)\nconst int* ptr2C = &a;  // ptr2C = &b (OK); *ptr2C = 5 (EROARE)",
    trap: "Citirea de la dreapta la stânga ajută mereu: 'cPtr is a const pointer to int' vs 'ptr2C is a pointer to const int'."
  },
  {
    id: "fc-09",
    conceptId: "POO-03",
    category: "Fundamente & Memorie",
    term: "Parametru referință constantă (const T&)",
    source: "Curs 1, s11 · Curs 3, s5, s9 · V1/V2 Q2–Q7",
    prompt: "De ce se transmit obiectele ca 'const T&' în constructori de copiere, operatori și catch?",
    definition: "Combină eficiența transmiterii prin referință (fără copiere pe stivă) cu protecția la modificare și compatibilitatea cu valori temporare.",
    points: [
      "Nu apelează constructorul de copiere (rapid, fără alocări suplimentare).",
      "Împiedică modificarea accidentală a argumentului în interiorul funcției.",
      "Permite legarea obiectelor constante ȘI a obiectelor temporare (prvalue), ex: 'a = OraExacta(0,0,58);'."
    ],
    code: "OraExacta& operator=(const OraExacta& sursa);\n// Daca lipseste 'const', apelul:\noe = OraExacta(0, 0, 58); // EROARE: prvalue nu se leaga la T& non-const!",
    trap: "În operator>> (extragere din flux), parametrul NU trebuie să fie const (istream&, T&), deoarece obiectul urmează să fie populat!"
  },
  {
    id: "fc-10",
    conceptId: "POO-03",
    category: "Fundamente & Memorie",
    term: "Funcție membră const & Obiect const",
    source: "Curs 1, s11 · Curs 2, s2 · V2 Q2",
    prompt: "Ce garantează o metodă declarată cu 'const' la final și ce metode pot fi apelate pe un obiect 'const'?",
    definition: "O metodă 'tip metoda() const' promite compilatorului că nu va modifica niciun atribut (non-mutable) al obiectului curent (*this este tratat ca read-only).",
    points: [
      "'const' trebuie scris atât în declararea din clasă, cât și în definirea din afara clasei.",
      "Pe un obiect declarat 'const Clasa obj;' (sau primit ca 'const Clasa&') se pot apela EXCLUSIV metodele marcate 'const'!",
      "Funcțiile 'static' și funcțiile 'friend' NU pot avea calificatorul 'const' la final (nu au pointer 'this')."
    ],
    code: "class Mediu {\n  float temp = 0;\npublic:\n  float aflaTemp() const { return temp; }\n  void schimbaTemp(float t) { temp = t; }\n};\nconst Mediu bazic;\nbazic.aflaTemp();    // OK\n// bazic.schimbaTemp(5); // EROARE de compilare!",
    trap: "În V1 Q2 operator== este friend (fără const la final!), iar în V2 Q2 este funcție membră (OBLIGATORIU cu const la final!)."
  },
  {
    id: "fc-11",
    conceptId: "POO-04",
    category: "Fundamente & Memorie",
    term: "Pointerul implicit this",
    source: "Curs 1, s13 · Curs 2, s5, s10 · Curs 3, s9–s10",
    prompt: "Ce este pointerul 'this', când se folosește și unde este interzis?",
    definition: "Orice funcție membră nestatică primește implicit pointerul 'this', care reține adresa obiectului pentru care s-a făcut apelul.",
    points: [
      "Dezambiguizează atributele clasei acoperite (shadowed) de parametri cu același nume: 'this->x = x;'.",
      "Permite returnarea obiectului curent prin referință ('return *this;') în operator=, operator+= și method chaining.",
      "Permite testul de autoatribuire în operator=: 'if (this != &other)'.",
      "Este permis în constructori, dar INTERZIS în metode 'static' și în funcții 'friend'."
    ],
    code: "Chain& setX(int x) {\n  this->x = x;\n  return *this; // permite c.setX(1).setY(2);\n}",
    trap: "Scrierea 'this->counter' pentru un atribut static sau folosirea 'this' într-o funcție friend produce eroare de compilare."
  },
  {
    id: "fc-12",
    conceptId: "POO-04",
    category: "Fundamente & Memorie",
    term: "Operatorul de rezoluție de domeniu (::)",
    source: "Curs 1, s7, s9 · Curs 3, s3 · Curs 4, s8, s14",
    prompt: "Care sunt rolurile operatorului '::' în C++ și poate fi el supradefinit?",
    definition: "Operatorul '::' specifică explicit contextul (clasă, namespace sau scope global) din care face parte un identificator.",
    points: [
      "Implementarea metodelor în afara clasei: 'AntrenamentCardio::AntrenamentCardio(...)'.",
      "Apelarea metodei sau operatorului din clasa de bază în clasa derivată: 'Base::operator=(other);' sau 'Percutie::afiseazaInfo();'.",
      "Accesul la membri statici ('Sensor::getCount()'), la variabile globale acoperite ('::x') sau dezambiguizarea în moștenire multiplă ('BaseA::f()').",
      "NU poate fi supradefinit niciodată (precedență maximă — clasa 1)."
    ],
    code: "Angajat& Angajat::operator=(const Angajat& p) {\n  if (this != &p) {\n    Persoana::operator=(p); // apel explicit catre baza!\n  }\n  return *this;\n}",
    trap: "Omiterea 'Base::' când apelezi din derivată o metodă cu același nume din bază provoacă recursivitate infinită (stack overflow)!"
  },
  {
    id: "fc-13",
    conceptId: "POO-05",
    category: "Fundamente & Memorie",
    term: "Alocare dinamică: new / delete vs. new[] / delete[]",
    source: "Curs 1, s12 · Curs 3, s13 · V1/V2 Q3–Q6",
    prompt: "Cum funcționează operatorii new și delete față de malloc/free și de ce contează '[]'?",
    definition: "'new' și 'delete' sunt operatori C++ (nu funcții) care gestionează simultan memoria pe heap ȘI apelul constructorului / destructorului.",
    points: [
      "'new T(args)' alocă spațiu în heap, apelează constructorul și returnează pointer de tip T* (fără cast manual).",
      "'delete ptr' apelează destructorul obiectului și eliberează memoria.",
      "Prezența '[]' la alocare ('new T[n]') OBLIGĂ la prezența '[]' și la eliberare ('delete[] vec')."
    ],
    code: "char* buf = new char[strlen(src) + 1];\nstrcpy(buf, src);\n// ...\ndelete[] buf; // obligatoriu cu []!\nbuf = NULL;",
    trap: "Folosirea 'delete vec;' fără '[]' pe un tablou alocat cu 'new[]' eliberează/distruge incomplet memoria (memory leak / undefined behavior)!"
  },
  {
    id: "fc-14",
    conceptId: "POO-05",
    category: "Fundamente & Memorie",
    term: "Memory Leak & Dangling Pointer",
    source: "Curs 1, s12 · Curs 2, s4 · Curs 7, s5",
    prompt: "Care este diferența dintre un memory leak și un dangling pointer și cum se previn?",
    definition: "Două erori clasice de gestionare a memoriei dinamice pe heap în C++.",
    points: [
      "Memory leak: pierderea referinței către o zonă alocată pe heap fără a apela 'delete'/'delete[]' (ex. suprascrierea unui pointer înainte de eliberare sau destructor ne-virtual).",
      "Dangling pointer: pointer care mai reține adresa unei zone de memorie deja eliberate cu 'delete'.",
      "Prevenție în stilul cursului: eliberare în destructor (RAII), 'delete[] dest;' înainte de realocare și setarea 'ptr = NULL;' imediat după 'delete'."
    ],
    code: "delete p;\np = NULL; // previne dangling pointer (al doilea delete pe NULL este inofensiv)",
    trap: "În operator>> sau operator=, dacă faci 'marca = new char[...]' fără 'delete[] marca;' înainte, pierzi vechea zonă din heap (memory leak)!"
  },
  {
    id: "fc-15",
    conceptId: "POO-05",
    category: "Fundamente & Memorie",
    term: "Pattern-ul setString / clearString & Vectori Polimorfici (Base**)",
    source: "Curs 4, s6, s11, s14–s15 · Curs 6, s2 · Curs 7, s11",
    prompt: "Cum se gestionează sigur atributele 'char*' și colecțiile de obiecte polimorfice în stilul cursului?",
    definition: "Două șabloane recurente în curs pentru evitarea duplicării codului la șiruri dinamice și stocarea eterogenă a subclaselor.",
    points: [
      "setString(char*& dest, const char* src): primește referință la pointer (char*&), șterge vechea memorie, verifică 'src != NULL' și alocă 'strlen(src) + 1'.",
      "Base** evidenta = new Base*[n]: vector dinamic de pointeri către clasa de bază (abstractă), unde fiecare element poate pointa la altă clasă derivată fără object slicing.",
      "La dezalocarea unei compoziții 'Base**': întâi 'delete evidenta[i]' în buclă, apoi 'delete[] evidenta'."
    ],
    code: "void setString(char*& dest, const char* src) {\n  delete[] dest;\n  if (src != NULL) {\n    dest = new char[strlen(src) + 1];\n    strcpy(dest, src);\n  } else dest = NULL;\n}",
    trap: "Atributul 'char*' trebuie inițializat cu NULL înainte de primul apel la setString(), altfel 'delete[] dest' încearcă să elibereze o adresă reziduală!"
  },

  // ================= DOMENIUL B: ARHITECTURĂ & SOLID =================
  {
    id: "fc-16",
    conceptId: "POO-06",
    category: "Arhitectură & SOLID",
    term: "Agregare (Weak Aggregation — HAS-A)",
    source: "Curs 2, s12–s13 · Curs 4, s2–s4 · V1/V2 Q1",
    prompt: "Ce este agregarea și ce se întâmplă cu obiectele-parte la distrugerea containerului?",
    definition: "Relație 'has-a' / 'has-many' slabă în care obiectul-container cunoaște/folosește obiectul-conținut, dar NU îi deține ciclul de viață.",
    points: [
      "Partea este independentă de întreg și poate exista și fără acesta (ex: Cărțile fără Bibliotecă; Șoferul fără Mașina închiriată; Instructorul și Antrenamentele atribuite).",
      "Distrugerea containerului NU distruge părțile.",
      "Se implementează tipic prin pointeri ('Vehicul* vehiculInchiriat') sau referințe transmise din exterior; nu preia interfața clasei conținute."
    ],
    code: "class Sofer {\n  Vehicul* vehiculInchiriat = NULL; // agregare: masina apartine flotei!\npublic:\n  ~Sofer() { /* NU facem delete vehiculInchiriat! */ }\n};",
    trap: "Apelarea 'delete' în destructorul clasei care agregă un obiect partajat duce la double-free când proprietarul real îl distruge!"
  },
  {
    id: "fc-17",
    conceptId: "POO-06",
    category: "Arhitectură & SOLID",
    term: "Compoziție (Strong Aggregation — HAS-A)",
    source: "Curs 2, s13 · Curs 4, s11–s13 · Curs 7, s11 · V1/V2 Q1",
    prompt: "Prin ce se deosebește compoziția de agregare?",
    definition: "Relație 'has-a' puternică în care obiectul-container POSEDĂ obiectul-conținut și îi controlează exclusiv existența.",
    points: [
      "Dacă întregul este distrus, toate părțile sale sunt distruse automat împreună cu el (ex: Carte ↔ Pagini; Persoana ↔ Adresa; Flota deținută exclusiv de Sistem).",
      "Implementată fie ca atribut obiect prin valoare ('Adresa adr;'), fie ca vector de pointeri creați și eliberați exclusiv de container.",
      "Nu expune interfața părții în interfața containerului (spre deosebire de moștenire)."
    ],
    code: "class Persoana {\nprotected:\n  Adresa adr; // compozitie: construita si distrusa odata cu Persoana\n};",
    trap: "În operator= al unei clase cu compoziție (ex. Persoana), dacă scrii propriul operator=, trebuie să copiezi explicit și membrul compus ('adr = p.adr;')!"
  },
  {
    id: "fc-18",
    conceptId: "POO-07",
    category: "Arhitectură & SOLID",
    term: "Moștenire (IS-A) & Regimurile de derivare",
    source: "Curs 1, s8 · Curs 4, s2–s4, s9 · V1/V2 Q1c, Q2",
    prompt: "Cum transformă regimurile de moștenire (public, protected, private) drepturile de acces ale bazei?",
    definition: "Moștenirea modelează relația generalizare–specializare ('IS-A'), preluând atributele și interfața clasei de bază conform regimului de derivare.",
    points: [
      "Membrii 'private' din bază rămân INACCESIBILI direct în derivată indiferent de tipul moștenirii.",
      "Derivare public (cea mai uzuală): protected → protected, public → public. Singura care permite conversia automată Derived* → Base* în exterior!",
      "Derivare protected: protected → protected, public → protected.",
      "Derivare private (implicită la class!): protected → private, public → private (se comportă aproape ca o agregare)."
    ],
    code: "class VehiculCatB : public Vehicul { // derivare publica!\n  // membrii protected din Vehicul raman protected\n  // membrii public din Vehicul raman public\n};",
    trap: "La moștenire private sau protected, upcasting-ul 'Base* p = new Derived();' în main() (cerința Q6!) este INTERZIS de compilator!"
  },
  {
    id: "fc-19",
    conceptId: "POO-07",
    category: "Arhitectură & SOLID",
    term: "Moștenire multiplă",
    source: "Curs 4, s2, s7 · Curs 5, s9–s10 · Curs 7, s11 · V1/V2 Q1",
    prompt: "Cum funcționează moștenirea multiplă în C++ și ce ambiguități poate introduce?",
    definition: "Capacitatea unei clase C++ de a moșteni direct două sau mai multe clase de bază / interfețe (ex: o clasă abstractă + una sau mai multe interfețe).",
    points: [
      "Sintaxă: 'class Thermostat : public Device, public ISwitchable, public IControllable' (fiecare bază își specifică propriul regim public/private).",
      "Dacă două baze au o metodă sau un atribut cu același nume, apelul direct 'd.afisare()' este ambiguu la name lookup (chiar dacă parametrii diferă!).",
      "Dezambiguizarea se face cu operatorul de rezoluție: 'd.BaseA::afisare();'."
    ],
    code: "class Door : public Device, public ISwitchable {\npublic:\n  void switchOn() override;\n  bool getState() override;\n};",
    trap: "Dacă scrii 'class C : public A, B', clasa B este moștenită PRIVATE implicit! Trebuie scris 'public' înaintea fiecărei baze."
  },
  {
    id: "fc-20",
    conceptId: "POO-07",
    category: "Arhitectură & SOLID",
    term: "Diamond Problem & Moștenire virtuală",
    source: "Curs 4, s8 · Curs 5, s8–s9",
    prompt: "Ce este 'diamond problem' și cum o rezolvă moștenirea virtuală în C++?",
    definition: "Apare când B și C moștenesc din A, iar D moștenește atât din B cât și din C — duplicând subobiectul A în D și creând ambiguități.",
    points: [
      "Soluție: B și C moștenesc virtual clasa A ('class B : virtual public A', 'class C : virtual public A'), astfel încât D conține o SINGURĂ instanță a subobiectului A.",
      "Regulă specială de construcție: în moștenirea virtuală, constructorul celei mai adânci clase (D) este responsabil să apeleze explicit constructorul cu parametri al bazei virtuale A(...) în lista sa de inițializare!",
      "Dacă D nu apelează explicit A(id), se va apela constructorul default A() (ignorând apelurile din B și C)."
    ],
    code: "class Percutie : virtual public InstrumentMuzical { ... };\nclass CuCoarde : virtual public InstrumentMuzical { ... };\nclass Pian : public Percutie, public CuCoarde {\npublic:\n  Pian(int id, int m, int c) : InstrumentMuzical(id), Percutie(id, m), CuCoarde(id, c) {}\n};",
    trap: "Dacă și Percutie și CuCoarde suprascriu play(), Pian TREBUIE să suprascrie și ea play(), altfel compilatorul raportează 'no unique final overrider'!"
  },
  {
    id: "fc-21",
    conceptId: "POO-08",
    category: "Arhitectură & SOLID",
    term: "SRP — Single Responsibility Principle",
    source: "Curs 1, s8 · Curs 6, s12 · V1/V2 Q1",
    prompt: "Ce enunță principiul Single Responsibility (S din SOLID)?",
    definition: "O clasă trebuie să aibă o singură responsabilitate — adică un singur motiv pentru a fi modificată.",
    points: [
      "În V1: separăm responsabilitățile în Antrenament (datele/logica activității), Instructor (calificări și asignări proprii) și SalaFitness (gestiunea colecțiilor).",
      "În V2: separăm Vehicul, Sofer și FirmaInchirieri.",
      "Crește coeziunea, lizibilitatea și ușurința de testare unitară."
    ],
    code: "// Gresit: clasa Vehicul gestioneaza si lista tuturor soferilor firmei.\n// Corect: Vehicul modeleaza masina, Sofer modeleaza clientul, FirmaInchirieri coordoneaza.",
    trap: "O clasă 'God Object' care amestecă datele vehiculului, datele șoferului și gestiunea flotei încalcă direct SRP la Q1."
  },
  {
    id: "fc-22",
    conceptId: "POO-08",
    category: "Arhitectură & SOLID",
    term: "OCP — Open-Closed Principle",
    source: "Curs 4, s4 · Curs 6, s12 · V1/V2 Q1 (enunț)",
    prompt: "Ce înseamnă Open-Closed Principle și ce frază din enunțul V1/V2 îl cere direct?",
    definition: "Entitățile software (clase, module, funcții) trebuie să fie DESCHISE pentru extindere, dar ÎNCHISE pentru modificare (Bertrand Meyer / Robert Martin).",
    points: [
      "Declanșator direct în V1/V2: 'intenționează să își diversifice oferta în viitor' (noi tipuri de antrenamente / noi categorii de vehicule).",
      "Funcționalitățile noi se adaugă creând clase derivate noi (ex. AntrenamentYoga, VehiculCatA), fără a modifica codul din SalaFitness sau FirmaInchirieri.",
      "Se obține lucrând polimorfic prin pointeri/referințe la clasa de bază abstractă / interfață."
    ],
    code: "// Conform OCP: SalaFitness lucreaza cu Antrenament*, nu cu if (tip == CARDIO) ...\nvoid adauga(Antrenament* a); // accepta automat orice clasa derivata viitoare!",
    trap: "Hardcodarea atributelor 'bool doarCardio, bool doarForta' sau switch-uri pe tipuri concrete încalcă OCP când oferta se diversifică!"
  },
  {
    id: "fc-23",
    conceptId: "POO-08",
    category: "Arhitectură & SOLID",
    term: "LSP — Liskov Substitution Principle",
    source: "Curs 4, s4, s9 · Curs 6, s12 · Curs 7, s3 · V1/V2 Q6",
    prompt: "Ce impune Liskov Substitution Principle asupra claselor derivate?",
    definition: "Obiectele unei clase de bază trebuie să poată fi înlocuite cu obiecte ale oricărei clase derivate fără a afecta corectitudinea programului.",
    points: [
      "Fundamentează subtyping-ul și apelul polimorfic prin pointer/referință la bază (testat la Q6).",
      "Reguli de contract (Curs 7, s3): la suprascrierea metodelor în derivate, precondițiile pot fi doar slăbite, postcondițiile pot fi doar întărite, iar invarianții bazei trebuie păstrați."
    ],
    code: "void proceseaza(const Vehicul& v) {\n  cout << v.calculeazaTarifZilnic(); // functioneaza corect pt orice subtip Vehicul\n}",
    trap: "O clasă derivată care aruncă 'not implemented' pentru o metodă din contractul bazei încalcă LSP!"
  },
  {
    id: "fc-24",
    conceptId: "POO-08",
    category: "Arhitectură & SOLID",
    term: "ISP — Interface Segregation Principle",
    source: "Curs 6, s12 · Curs 7, s11 · V1/V2 Q1",
    prompt: "De ce recomandă Interface Segregation Principle interfețe mici și dedicate?",
    definition: "Un client/modul nu trebuie forțat să depindă de metode pe care nu le folosește; sunt preferate mai multe interfețe specializate decât una generală.",
    points: [
      "Exemplu din Curs 7, s11: o ușă inteligentă implementează ISwitchable (deschis/închis), dar NU IControllable (nu are potențiometru), în timp ce termostatul le implementează pe ambele.",
      "Prevenim implementări goale / inutile în clasele concrete."
    ],
    code: "class ISwitchable { public: virtual void switchOn() = 0; virtual void switchOff() = 0; };\nclass IControllable { public: virtual void setValue(int) = 0; };",
    trap: "Nu pune metode specifice doar antrenamentelor cu greutăți în interfața generală implementată și de antrenamentele cardio!"
  },
  {
    id: "fc-25",
    conceptId: "POO-08",
    category: "Arhitectură & SOLID",
    term: "DIP — Dependency Inversion Principle",
    source: "Curs 6, s5, s11–s13 · V1/V2 Q1",
    prompt: "Ce prevede Dependency Inversion Principle și ce consecință are asupra derivării claselor?",
    definition: "Modulele high-level (politici/reguli ale aplicației) nu trebuie să depindă de modulele low-level (detalii tehnice); ambele trebuie să depindă de abstractizări.",
    points: [
      "Abstractizările nu depind de detalii, ci detaliile depind de abstractizări (interfața specifică nevoile nivelului high-level).",
      "High-level vs Low-level nu înseamnă poziția în ierarhia de moștenire, ci rolul arhitectural (ex. Car vs ThermalEngine).",
      "Consecință explicită în curs (Curs 6, s12): nicio clasă nu trebuie derivată dintr-o clasă concretă!"
    ],
    code: "// Consecinta DIP: derivam clasele concrete din clase ABSTRACTE / INTERFETE,\n// nu derivam Camion direct din clasa concreta Autoturism!",
    trap: "Dependency Inversion (principiu arhitectural despre direcția dependențelor) ≠ Dependency Injection (tehnică de transmitere din exterior a obiectelor)."
  },
  {
    id: "fc-26",
    conceptId: "POO-08",
    category: "Arhitectură & SOLID",
    term: "Tight vs. Loose Coupling & Dependency Injection",
    source: "Curs 6, s6–s7, s9–s10",
    prompt: "Cum se trece de la tight coupling la loose coupling folosind Dependency Injection?",
    definition: "Decuplarea unei clase de implementările concrete ale colaboratorilor săi prin utilizarea interfețelor și injectarea dependențelor din exterior.",
    points: [
      "Tight coupling: clasa Car conține direct 'Engine engine;' (obiect concret) — dacă apare ElectricEngine, clasa Car trebuie rescrisă.",
      "Loose coupling + Dependency Injection: clasa Car reține 'IEngine& engine;' (sau 'IEngine*') și primește obiectul concret prin constructor din exterior.",
      "Decuplează crearea obiectelor de utilizarea lor."
    ],
    code: "class Car {\n  IEngine& engine; // loose coupling (referinta/pointer la interfata)\npublic:\n  Car(IEngine& eng) : engine(eng) {} // Dependency Injection\n};",
    trap: "Nu poți scrie atributul 'IEngine engine;' prin valoare deoarece o interfață/clasă abstractă nu poate fi instanțiată — folosește IEngine* sau IEngine&!"
  },
  {
    id: "fc-27",
    conceptId: "POO-09",
    category: "Arhitectură & SOLID",
    term: "Diagrama de clase (Convenții Q1)",
    source: "Curs 4, s11 · Curs 6, s9 · Curs 7, s11 · V1/V2 Q1",
    prompt: "Ce elemente obligatorii trebuie trecute în diagrama de clase la subiectul 1 (6p)?",
    definition: "Reprezentare grafică structurată a claselor, membrilor și relațiilor arhitecturale ale sistemului.",
    points: [
      "Pentru fiecare clasă: (a) atribute + vizibilitate (private/protected/public), (b) metode + vizibilitate + tip (virtuale '=0', virtuale, suprascrise 'override', ne-virtuale), (c) ce moștenește/implementează + tipul moștenirii (public).",
      "Etichetarea clară a relațiilor pe săgeți: moștenire/derivare, implementează, compoziție, agregare.",
      "Respectarea constrângerilor: min. 1 interfață (fără atribute, totul '= 0') + min. 1 clasă abstractă + min. 1 atribut & 1 metodă în plus în fiecare clasă derivată."
    ],
    code: "// Antet caseta conform Curs 7, s11:\n// AntrenamentCardio : public Antrenament\n// private: int ritmCardiacTinta;\n// public:  double calculeazaCalorii() const override;",
    trap: "Omiterea tipului moștenirii ('public'), a nivelului de vizibilitate sau a marcajelor 'virtual' / 'override' scade direct din cele 6 puncte ale Q1!"
  },

  // ================= DOMENIUL C: POLIMORFISM & ABSTRACȚII =================
  {
    id: "fc-28",
    conceptId: "POO-10",
    category: "Polimorfism & Abstracții",
    term: "Tip static vs. Tip dinamic",
    source: "Curs 5, s2–s3 · V1/V2 Q6",
    prompt: "Care este diferența dintre tipul static și tipul dinamic al unei variabile pointer/referință?",
    definition: "Distincția fundamentală între ceea ce știe compilatorul la declarare și obiectul real aflat în memorie la execuție.",
    points: [
      "Tipul static: tipul cu care variabila a fost declarată în cod (cunoscut la compilare, nu se schimbă niciodată). Stabilește CE metode sunt legale la apel!",
      "Tipul dinamic: tipul de facto al obiectului către care pointează variabila la un moment dat în runtime (se poate schimba la reasignarea pointerului)."
    ],
    code: "Percutie* p = new Percutie(5, \"lemn\", \"Premier\"); // static: Percutie*, dinamic: Percutie\np = new Toba(5, \"lemn\", \"Premier\", \"plastic\");   // static: Percutie*, dinamic: Toba",
    trap: "Chiar dacă tipul dinamic al lui 'p' este Toba, compilatorul verifică legalitatea numelui metodei pe tipul STATIC (Percutie*)!"
  },
  {
    id: "fc-29",
    conceptId: "POO-10",
    category: "Polimorfism & Abstracții",
    term: "Early Binding (static) vs. Late Binding (dinamic)",
    source: "Curs 5, s2, s4 · V1/V2 Q6",
    prompt: "Când se folosește early binding și ce condiții cumulative activează late binding în C++?",
    definition: "Binding-ul conectează apelul unei funcții cu adresa codului executat — fie la compilare (early), fie la runtime (late).",
    points: [
      "Early binding (legare statică): rezolvată de compilator + linker pe baza tipului static. Este comportamentul implicit în C++.",
      "Late binding (legare dinamică): rezolvată la runtime pe baza tipului dinamic, prin VTABLE/VPTR.",
      "Cele 2 condiții OBLIGATORII pentru late binding în C++: (1) metoda este declarată 'virtual' în bază ȘI (2) apelul se face prin pointer sau referință!"
    ],
    code: "VehiculCatB m(\"Dacia\", \"B-01-AA\", 5, \"Sedan\");\nVehicul* ptr = &m;\nptr->afiseaza(); // LATE binding (virtual + pointer)\nm.afiseaza();    // EARLY binding (apel direct pe obiect, tip cunoscut sigur)",
    trap: "În Java late binding este implicit; în C++, fără cuvântul 'virtual' în bază, 'ptr->afiseaza()' face early binding și apelează metoda din bază!"
  },
  {
    id: "fc-30",
    conceptId: "POO-10",
    category: "Polimorfism & Abstracții",
    term: "Funcții virtuale: reguli & restricții (ctor / static)",
    source: "Curs 5, s4, s7 · V1/V2 Q1b, Q6",
    prompt: "De ce constructorii și metodele statice NU pot fi virtuale, și ce se întâmplă dacă apelezi o funcție virtuală în constructor?",
    definition: "Cuvântul-cheie 'virtual' în clasa de bază propagă automat caracterul virtual al metodei în toate clasele derivate din ierarhie.",
    points: [
      "Funcțiile 'static' NU pot fi virtuale: nu sunt legate de o instanță, nu primesc 'this' și nu au acces la VPTR.",
      "Constructorii NU pot fi virtuali (catch-22): un apel virtual are nevoie de VPTR, dar chiar constructorul este cel care inițializează VPTR-ul obiectului!",
      "Dacă o metodă virtuală este apelată din interiorul unui constructor, se apelează versiunea clasei curente (legare statică), nu cea din clasa derivată încă neconstruită."
    ],
    code: "class Base {\npublic:\n  // virtual Base();        // EROARE: ctor nu poate fi virtual\n  // virtual static void f(); // EROARE: static nu poate fi virtual\n  virtual ~Base() {}        // CORECT si RECOMANDAT!\n};",
    trap: "Dacă o metodă este declarată 'virtual' în bază, ea rămâne virtuală în toate derivatele chiar dacă nu mai scrii explicit cuvântul 'virtual' în subclase."
  },
  {
    id: "fc-31",
    conceptId: "POO-11",
    category: "Polimorfism & Abstracții",
    term: "Mecanismul VTABLE & VPTR",
    source: "Curs 5, s5–s6 · Curs 6, s4 · V1/V2 Q6",
    prompt: "Cum implementează compilatorul C++ polimorfismul dinamic cu VTABLE și VPTR?",
    definition: "Infrastructura internă generată automat de compilator pentru orice clasă care are sau moștenește cel puțin o funcție virtuală.",
    points: [
      "VTABLE: tabel unic PER CLASĂ, stocând adresele versiunilor active ale funcțiilor virtuale pentru acea clasă.",
      "VPTR (*__vptr): pointer ascuns adăugat în FIECARE OBIECT (în zona subobiectului de bază), moștenit de clasele derivate.",
      "La instanțierea unui obiect Derived, constructorul setează __vptr să pointeze la VTABLE-ul lui Derived; la 'basePtr->f()', se citește basePtr->__vptr → VTABLE Derived → Derived::f()."
    ],
    code: "DerivedA d;       // d.__vptr -> VTABLE DerivedA\nBase* ptr = &d;   // ptr vede zona Base a lui d (unde se afla __vptr!)\nptr->function2(); // urmareste __vptr -> executa DerivedA::function2()",
    trap: "Toate obiectele aceleiași clase împart același VTABLE, dar fiecare obiect are propriul său pointer VPTR în memorie!"
  },
  {
    id: "fc-32",
    conceptId: "POO-12",
    category: "Polimorfism & Abstracții",
    term: "Supraîncărcare / Supradefinire (Overload)",
    source: "Curs 1, s6, s8 · Curs 2, s7 · Curs 5, s4",
    prompt: "Ce înseamnă supraîncărcarea (overloading) funcțiilor și ce intră în semnătura unei funcții?",
    definition: "Definirea mai multor funcții cu ACELAȘI nume în același domeniu de vizibilitate, dar cu SEMNĂTURI DIFERITE (polimorfism static / ad-hoc, rezolvat la compilare).",
    points: [
      "Semnătura = numărul, ordinea și tipul parametrilor (+ calificatorul const al metodei).",
      "Tipul returnat NU face parte din semnătură pentru diferențierea overload-ului ('int f(int)' și 'void f(int)' produc eroare!).",
      "Atenție la parametrii cu valori implicite (trebuie puși la finalul listei) — pot genera ambiguitate între două funcții supraîncărcate."
    ],
    code: "void f(double, int); // functia initiala\nvoid f(int, double); // OK: ordine diferita\n// int f(double, int); // EROARE: difera doar tipul returnat!\n// void f(double, int, int = 0); // EROARE la f(1.0, 2): apel ambiguu!",
    trap: "În enunțul Q5 apare informal 'Suprascrieți operatorul <<', dar tehnic în C++ operatorii sunt SUPRAÎNCĂRCAȚI / SUPRADEFINIȚI (overload), nu suprascriși!"
  },
  {
    id: "fc-33",
    conceptId: "POO-12",
    category: "Polimorfism & Abstracții",
    term: "Redefinire (Name Hiding) & Shadowing",
    source: "Curs 4, s8 · Curs 5, s2, s4, s10",
    prompt: "Ce este redefinirea (name hiding) într-o clasă derivată și ce efect surpriză are asupra funcțiilor supraîncărcate din bază?",
    definition: "Apare când clasa derivată definește o metodă cu același nume ca în clasa de bază, FĂRĂ ca metoda din bază să fie virtuală (sau cu alți parametri).",
    points: [
      "Rezolvată prin legare statică: prin 'Base* p = &derived', apelul 'p->metoda()' execută versiunea din Base, NU din Derived!",
      "Name hiding ascunde TOATE supradefinirile cu acel nume din clasa de bază (ex: dacă Percutie are afiseazaInfo() și afiseazaInfo(char), iar Toba redefinește afiseazaInfo(), atunci 't.afiseazaInfo(\\'d\\')' dă eroare de compilare!).",
      "Shadowing de atribute: dacă derivata declară 'int id' când baza are deja 'int id', ambele există în memorie (dezambiguizare cu 'Baza::id')."
    ],
    code: "t.afiseazaInfo();           // apeleaza Toba::afiseazaInfo()\nt.Percutie::afiseazaInfo(); // apeleaza explicit Percutie::afiseazaInfo()\n// t.afiseazaInfo('d');     // EROARE: ascunsa de name hiding!",
    trap: "Înainte de rezolvarea overload-ului, compilatorul face name lookup și se oprește în clasa derivată imediat ce găsește numele metodei!"
  },
  {
    id: "fc-34",
    conceptId: "POO-12",
    category: "Polimorfism & Abstracții",
    term: "Suprascriere (Override) & Specificatorul override",
    source: "Curs 5, s4, s11 · V1/V2 Q1b, Q2, Q6",
    prompt: "Ce este suprascrierea (overriding) și de ce este recomandat specificatorul 'override' (C++11)?",
    definition: "Furnizarea în clasa derivată a unei implementări specifice pentru o metodă declarată 'virtual' în clasa de bază, păstrând EXACT același nume, aceeași listă de parametri, același const și tip returnat compatibil.",
    points: [
      "Realizează polimorfismul dinamic (la runtime) când apelul se face prin pointer sau referință la bază.",
      "Specificatorul 'override' este opțional sintactic, dar esențial în practică: obligă compilatorul să verifice că există o metodă virtuală identică în bază.",
      "Dacă greșești tipul unui parametru sau uiți 'const', cu 'override' primești eroare clară la compilare în loc de name hiding tăcut!"
    ],
    code: "class Base { public: virtual void f(int x) const; };\nclass Derived : public Base {\npublic:\n  void f(int x) const override; // verificat de compilator!\n};",
    trap: "Dacă baza are 'virtual double arie() const = 0;' și în derivată scrii 'double arie()' fără 'const', NU ai suprascris metoda pură și derivata rămâne abstractă!"
  },
  {
    id: "fc-35",
    conceptId: "POO-12",
    category: "Polimorfism & Abstracții",
    term: "Specificatorul final & Named Constructor Idiom",
    source: "Curs 5, s10–s11",
    prompt: "Cum se poate opri suprascrierea unei metode virtuale sau derivarea unei clase în C++?",
    definition: "Cuvântul-cheie 'final' (C++11) blochează extinderea ulterioară la nivel de metodă virtuală sau la nivel de clasă întreagă.",
    points: [
      "Pe o metodă virtuală ('void f() override final {}'): clasele derivate de mai jos o moștenesc, dar NU o mai pot suprascrie.",
      "Pe o clasă ('class I final : public F {}'): nicio altă clasă nu mai poate moșteni din I.",
      "Alternativă clasică: constructor declarat 'private' + metodă statică de fabricare ('Named Constructor Idiom', ex: 'Base::makeObj(1)')."
    ],
    code: "class I final : public F { };\n// class N : public I { }; // EROARE: nu se poate deriva dintr-o clasa final!",
    trap: "'final' pe o metodă este permis doar dacă metoda respectivă este virtuală!"
  },
  {
    id: "fc-36",
    conceptId: "POO-13",
    category: "Polimorfism & Abstracții",
    term: "Funcție virtuală pură (= 0) & Clasă abstractă",
    source: "Curs 6, s2 · V1/V2 Q1, Q2, Q4, Q6",
    prompt: "Când devine o clasă abstractă în C++ și ce operații sunt permise / interzise cu ea?",
    definition: "O clasă este abstractă dacă are CEL PUȚIN o funcție virtuală pură ('virtual tip metoda(...) = 0;').",
    points: [
      "NU poate fi instanțiată direct (nici pe stack 'FigGeom f;', nici pe heap 'new FigGeom()').",
      "SE POT declara pointeri ('FigGeom* p') și referințe ('FigGeom& r') către clasa abstractă pentru polimorfism.",
      "Poate conține atribute (uzual protected), constructori (apelați de subclase), metode concrete (care pot apela intern metodele '= 0'!) și destructor virtual."
    ],
    code: "class Antrenament {\nprotected:\n  char* denumire;\npublic:\n  virtual const char* getTip() const = 0; // functie virtuala pura\n  virtual ~Antrenament() {}\n};",
    trap: "Chiar dacă o clasă abstractă nu poate fi instanțiată singură, ea POATE și TREBUIE să aibă constructor pentru inițializarea atributelor proprii!"
  },
  {
    id: "fc-37",
    conceptId: "POO-13",
    category: "Polimorfism & Abstracții",
    term: "Clasă concretă vs. Clasă derivată abstractă",
    source: "Curs 6, s2–s3, s5 · V1/V2 Q1, Q2",
    prompt: "Când este o clasă derivată 'concretă' și când rămâne tot 'abstractă'?",
    definition: "Statutul clasei derivate depinde de implementarea TUTUROR metodelor virtuale pure moștenite pe lanțul ierarhic.",
    points: [
      "Clasă derivată abstractă: implementează doar o parte (sau niciuna) dintre metodele '= 0' moștenite (ex: Punct implementează afisare(), dar nu arie()/perimetru() din FigGeom — Curs 6, s3) → NU poate fi instanțiată!",
      "Clasă concretă: furnizează implementări (override) pentru TOATE funcțiile virtuale pure moștenite și nu introduce altele noi '= 0' → poate fi instanțiată (cerută la Q2 & Q3)."
    ],
    code: "// Daca baza are 2 metode '= 0', clasa derivata concreta TREBUIE\n// sa le suprascrie pe AMBELE pentru a putea crea obiecte in main()!",
    trap: "Tehnic, C++ permite derivarea unei clase abstracte dintr-o clasă concretă ('void g() override = 0;'), dar cursul o marchează nerecomandată (încalcă DIP)."
  },
  {
    id: "fc-38",
    conceptId: "POO-14",
    category: "Polimorfism & Abstracții",
    term: "Interfață în C++ vs. Clasă Abstractă",
    source: "Curs 6, s3–s4, s8 · Curs 7, s11 · V1/V2 Q1",
    prompt: "Cum se definește o interfață în C++ și cum diferă conceptual de o clasă abstractă?",
    definition: "În C++, o interfață este o clasă FĂRĂ atribute, având TOATE metodele virtuale pure ('= 0') și un destructor virtual.",
    points: [
      "Clasă abstractă: exprimă identitatea/categoria ('ESTE UN'), are atribute și cod comun partajat, grupează clase omogene; adăugarea unei metode concrete noi e ușoară.",
      "Interfață: exprimă un contract/abilitate ('SE COMPORTĂ CA'), nu are atribute, conectează clase eterogene (ex. un PDF și o factură pot fi printate); adăugarea unei metode noi obligă modificarea tuturor claselor implementatoare."
    ],
    code: "class IInchiriabil { // interfata C++: fara atribute!\npublic:\n  virtual double calculeazaTarifZilnic() const = 0;\n  virtual ~IInchiriabil() = default;\n};",
    trap: "La Q1, interfața NU trebuie să conțină atribute (conform definiției din Curs 6, s3 și diagramei din Curs 7, s11), în timp ce toate celelalte clase au atribute și metode!"
  },
  {
    id: "fc-39",
    conceptId: "POO-15",
    category: "Polimorfism & Abstracții",
    term: "Subtyping & Upcasting",
    source: "Curs 4, s4, s9, s15 · Curs 5, s4–s6 · V1/V2 Q6",
    prompt: "Ce este upcasting-ul și de ce permite apelarea metodelor suprascrise fără pierdere de date?",
    definition: "Conversia implicită a unui pointer sau a unei referințe de la clasa derivată către clasa de bază ('Base* p = &derived;' sau 'Base* p = new Derived();').",
    points: [
      "Sigură și automată la compilare (DOAR dacă moștenirea este 'public').",
      "În memorie rămâne intact întregul obiect derivat (nu se pierd atribute!), doar privim adresa prin prisma interfeței de bază.",
      "Combinat cu metode 'virtual' în bază, permite colecții uniforme ('Base**') și apel polimorfic (Q6)."
    ],
    code: "Vehicul* ptr = new VehiculCatB(\"Dacia\", \"B-99-OOP\", 5, \"Hatchback\");\nptr->afiseaza(); // apeleaza VehiculCatB::afiseaza()\ndelete ptr;\nptr = NULL;",
    trap: "Prin 'Vehicul* ptr' poți apela DOAR metodele care există în interfața clasei 'Vehicul', nu și metodele nou adăugate exclusiv în 'VehiculCatB'!"
  },
  {
    id: "fc-40",
    conceptId: "POO-15",
    category: "Polimorfism & Abstracții",
    term: "Object Slicing (Trunchierea obiectului)",
    source: "Curs 4, s4, s9, s15 · Curs 7, s5",
    prompt: "Când apare fenomenul de 'object slicing' și ce efecte negative are?",
    definition: "Apare la copierea sau transmiterea PRIN VALOARE a unui obiect derivat într-o variabilă de tipul clasei de bază ('Base b = derived;').",
    points: [
      "Atributele specifice clasei derivate sunt 'tăiate' (pierdute definitiv), păstrându-se doar subobiectul clasei de bază.",
      "VPTR-ul noului obiect 'b' devine cel al clasei Base, deci dispare comportamentul polimorfic al derivatei!",
      "Apare frecvent și la excepții dacă le prinzi prin valoare 'catch (std::exception e)' în loc de referință 'catch (const std::exception& e)'."
    ],
    code: "Percutie p;\nToba t;\np = t; // OBJECT SLICING: atributul 'membrana' din Toba se pierde in p!",
    trap: "Evită mereu transmiterea polimorfică prin valoare — folosește pointeri (Base*) sau referințe (const Base&)!"
  },

  // ================= DOMENIUL D: CONSTRUCTORI & CICLU DE VIAȚĂ =================
  {
    id: "fc-41",
    conceptId: "POO-16",
    category: "Constructori & Ciclu de Viață",
    term: "Rule of 0, Rule of 3 și Rule of 5",
    source: "Curs 3, s14 · V1/V2 Q2, Q4",
    prompt: "Ce spun regulile Rule of 0, Rule of 3 și Rule of 5 în C++?",
    definition: "Ghid fundamental care stabilește când trebuie scrise manual funcțiile membre speciale de gestionare a resurselor.",
    points: [
      "Rule of 0: dacă o clasă NU gestionează direct resurse dinamice (fără pointeri/heap), nu scrie manual copy ctor, operator= sau destructor — cele generate de compilator sunt corecte.",
      "Rule of 3: dacă clasa deține resurse alocate dinamic (ex. char*), TREBUIE implementați explicit TOȚI TREI: (1) Constructor de copiere, (2) Operator=, (3) Destructor.",
      "Rule of 5 (C++11+): Rule of 3 + (4) Constructor de mutare + (5) Operator= de mutare."
    ],
    code: "// Clasa cu char* -> Rule of 3 obligatoriu in Q2:\nClasa(const Clasa& other);\nClasa& operator=(const Clasa& other);\n~Clasa();",
    trap: "Implementarea destructorului cu 'delete[]' fără implementarea constructorului de copiere și a lui operator= garantează crash (double-free) la prima copiere!"
  },
  {
    id: "fc-42",
    conceptId: "POO-16",
    category: "Constructori & Ciclu de Viață",
    term: "Specificatorii = default și = delete",
    source: "Curs 2, s3 · V1/V2 Q2",
    prompt: "La ce folosesc '= default' și '= delete' introduși în C++11?",
    definition: "Controlează explicit generarea sau interzicerea funcțiilor de către compilator.",
    points: [
      "'= default': forțează compilatorul să genereze implementarea implicită (foarte util pentru 'Mediu() = default;' când am definit deja un constructor cu parametri, sau pentru 'virtual ~I() = default;').",
      "'= delete': interzice apelarea unei funcții (orice apel devine eroare de compilare).",
      "'= delete' poate fi pus pe ORICE funcție (nu doar constructori) — ex: blocarea copiilor sau prevenirea conversiilor implicite nedorite ('Mediu(float) = delete;' când există 'Mediu(int)')."
    ],
    code: "class Mediu {\npublic:\n  Mediu() = default;       // cere generarea ctor fara parametri\n  Mediu(int pres);\n  Mediu(float) = delete;   // previne conversia implicita float -> int!\n};",
    trap: "De îndată ce declari un constructor cu parametri, compilatorul NU mai generează constructorul default fără parametri decât dacă îl scrii manual sau pui '= default'!"
  },
  {
    id: "fc-43",
    conceptId: "POO-16",
    category: "Constructori & Ciclu de Viață",
    term: "Membrii care NU se moștenesc automat",
    source: "Curs 4, s7 · V1/V2 Q2, Q3, Q4",
    prompt: "Care sunt cele 4 categorii de funcții care NU se moștenesc automat în clasele derivate?",
    definition: "Deși clasa derivată moștenește atributele și metodele obișnuite ale bazei, funcțiile legate de identitatea/ciclul de viață al clasei nu se moștenesc clasic.",
    points: [
      "1. Constructorii (în C++11+ pot fi moșteniți doar explicit cu 'using Base::Base;', dar atenție dacă derivata are atribute noi neinițializate!).",
      "2. Destructorul (fiecare clasă are propriul său destructor).",
      "3. Operatorul de atribuire 'operator=' (ascuns de cel generat automat în derivată).",
      "4. Funcțiile 'friend' (prietenia nu se transmite subclaselor)."
    ],
    code: "class Derived : public Base {\npublic:\n  using Base::Base; // C++11: singurul mod de a mosteni explicit ctor-ii bazei\n};",
    trap: "Dacă Base are 'Base(int x)' și Derived nu declară niciun constructor (și nici 'using Base::Base;'), atunci 'Derived d(5);' dă eroare de compilare!"
  },
  {
    id: "fc-44",
    conceptId: "POO-17",
    category: "Constructori & Ciclu de Viață",
    term: "Constructori & Lista de inițializare (:)",
    source: "Curs 1, s14 · Curs 2, s8 · V1/V2 Q3",
    prompt: "De ce este preferată (și când e obligatorie) lista de inițializare a unui constructor?",
    definition: "Constructorul creează și inițializează obiectul (același nume cu clasa, fără tip returnat — nici măcar void). Lista de inițializare ':' construiește și inițializează atributele într-un singur pas.",
    points: [
      "OBLIGATORIE pentru: (1) atribute 'const' nestatice, (2) atribute referință 'T&', (3) apelul constructorului cu parametri al clasei de bază, (4) membri obiect (compoziție) fără constructor default.",
      "Pentru atribute dinamice ('char*'), în listă punem ': nume(NULL)' și în corp facem alocarea cu 'new char[...]' și 'strcpy'."
    ],
    code: "Mediu::Mediu(float t, int atm, float p) : temp(t), pres(atm) {\n  if (p > 0) ph = p; // validare in corp\n}",
    trap: "Ordinea inițializării reale este ordinea în care atributele sunt DECLARATE în clasă, nu ordinea scrisă în lista ':'!"
  },
  {
    id: "fc-45",
    conceptId: "POO-17",
    category: "Constructori & Ciclu de Viață",
    term: "Ordinea constructorilor în ierarhii de moștenire",
    source: "Curs 4, s5–s7 · V1/V2 Q3",
    prompt: "În ce ordine se execută constructorii la crearea unui obiect derivat și cum se transmite starea către bază?",
    definition: "Construcția pornește întotdeauna de la rădăcina ierarhiei spre clasa derivată.",
    points: [
      "Ordinea exactă: (1) Constructorul clasei de bază → (2) Constructorii membrilor obiect (compoziție) → (3) Corpul constructorului clasei derivate.",
      "Constructorul bazei TREBUIE apelat în lista de inițializare: 'Derived(int x, int y) : Base(x), atrD(y) {}'.",
      "Dacă nu este menționat explicit în listă, compilatorul încearcă să apeleze constructorul fără parametri 'Base()'."
    ],
    code: "VehiculCatB::VehiculCatB(const char* m, const char* nr, int loc)\n  : Vehicul(m, nr), nrLocuri(loc) { // apel explicit ctor Vehicul!\n}",
    trap: "Scrierea 'Base(x);' ÎN CORPUL '{ Base(x); }' al constructorului derivat NU inițializează baza — creează un obiect temporar anonim (sau dă eroare dacă nu există Base())!"
  },
  {
    id: "fc-46",
    conceptId: "POO-18",
    category: "Constructori & Ciclu de Viață",
    term: "Constructorul de copiere (Shallow vs. Deep Copy & Copy Elision)",
    source: "Curs 1, s15–s16 · Curs 3, s10 · Curs 4, s7, s13 · V1 Q4",
    prompt: "Când se apelează constructorul de copiere, de ce primește 'const T&' și cum diferă de operator= ?",
    definition: "Creează un OBIECT NOU pe baza unui obiect deja existent ('Clasa(const Clasa& c)').",
    points: [
      "Parametrul TREBUIE transmis prin referință ('const Clasa&'); prin valoare ar produce o buclă infinită de copieri!",
      "Apelat la: 'Carte c2(c1);', 'Carte c3 = c1;' (atenție: '=' la declarare e copy ctor, NU operator=!), transmitere prin valoare în funcție, returnare prin valoare.",
      "Shallow copy (implicit): copiază doar adresele pointerilor. Deep copy (explicit): alocă memorie nouă pe heap și copiază conținutul.",
      "Copy elision (C++17): optimizare prin care 'Test t = Test();' construiește direct obiectul fără copy ctor. În clase derivate, apelează ': Base(other)' în listă!"
    ],
    code: "Angajat::Angajat(const Angajat& p) : Persoana(p), salariu(p.salariu) {\n  setAngajator(p.angajator); // deep copy pt atributul propriu\n}",
    trap: "Dacă scrii copy ctor în clasa derivată și uiți ': Persoana(p)' în lista de inițializare, partea de bază va fi inițializată cu constructorul default, pierzând datele bazei!"
  },
  {
    id: "fc-47",
    conceptId: "POO-19",
    category: "Constructori & Ciclu de Viață",
    term: "Constructori care deleagă (Delegating Constructors)",
    source: "Curs 2, s8 · Test v1 Q4 (explicit!)",
    prompt: "Cum se implementează un constructor (inclusiv copy constructor) care deleagă și ce restricție strictă are lista sa de inițializare?",
    definition: "Mecanism C++11 prin care un constructor redirecționează crearea obiectului către un alt constructor al ACELEIAȘI clase, în lista de inițializare.",
    points: [
      "Pentru Test v1 Q4 (copy ctor delegat): 'AntrenamentForta(const AntrenamentForta& o) : AntrenamentForta(o.denumire, o.durata, o.greutate) {}'.",
      "Reutilizează validările și alocarea deep-copy deja scrise în constructorul cu parametri.",
      "REGULĂ CRITICĂ: Lista de inițializare a unui constructor care deleagă NU are voie să mai conțină niciun alt atribut și nici apel la clasa de bază! Orice pas suplimentar se scrie în corpul '{ ... }'."
    ],
    code: "Instructor::Instructor(const Instructor& o)\n  : Instructor(o.nume, o.calificare, o.aniExp) { // delegare valida!\n  // aici in corp se pot face operatii suplimentare daca e nevoie\n}",
    trap: "1) ': Base(o), Clasa(o.x)' -> EROARE de compilare! 2) Apelul 'Clasa(o.x);' în interiorul corpului '{}' NU deleagă, ci creează un obiect temporar separat!"
  },
  {
    id: "fc-48",
    conceptId: "POO-20",
    category: "Constructori & Ciclu de Viață",
    term: "Destructor (~Clasa), RAII & Ordinea distrugerii",
    source: "Curs 1, s16 · Curs 4, s7, s14 · Test v2 Q4 (explicit!)",
    prompt: "Ce reguli are destructorul unei clase derivate și în ce ordine se distrug obiectele?",
    definition: "Funcție membră publică, unică pe clasă, fără tip returnat și fără parametri ('~Clasa()'), apelată automat la finalul duratei de viață a obiectului (principiul RAII).",
    points: [
      "Ordinea distrugerii este EXACT INVERSĂ construcției: (1) Corpul ~Derived() → (2) Destructorii membrilor proprii → (3) Destructorul ~Base().",
      "În implementarea '~Derived()' (Test v2 Q4) se eliberează DOAR atributele alocate dinamic de clasa derivată!",
      "NU se apelează niciodată explicit '~Base()' din '~Derived()' — compilatorul îl apelează automat!"
    ],
    code: "VehiculCatB::~VehiculCatB() {\n  delete[] tipCaroserie;\n  tipCaroserie = NULL;\n  // ~Vehicul() se apeleaza automat imediat dupa!\n}",
    trap: "Dacă încerci să dai 'delete[] marca;' (atribut eliberat deja de ~Vehicul()) și în ~VehiculCatB(), vei provoca double-free crash!"
  },
  {
    id: "fc-49",
    conceptId: "POO-20",
    category: "Constructori & Ciclu de Viață",
    term: "Destructor virtual & Destructor virtual pur (= 0)",
    source: "Curs 5, s7 · Curs 6, s3–s4 · V1/V2 Q1, Q4, Q6",
    prompt: "De ce este obligatoriu destructorul virtual într-o clasă de bază polimorfică și ce particularitate are destructorul virtual pur?",
    definition: "Declararea 'virtual ~Base()' asigură legarea dinamică la apelul 'delete basePtr;', distrugând complet obiectul derivat.",
    points: [
      "Fără 'virtual ~Base()', instrucțiunea 'delete basePtr;' (unde basePtr pointează la un Derived) apelează DOAR '~Base()', lăsând memoria din Derived neeliberată (memory leak / undefined behavior).",
      "Destructor virtual pur ('virtual ~Interface() = 0;'): marchează clasa ca abstractă/interfață, DAR necesită OBLIGATORIU o implementare goală în afara clasei: 'Interface::~Interface() {}'!"
    ],
    code: "class Interface {\npublic:\n  virtual ~Interface() = 0;\n};\nInterface::~Interface() { } // OBLIGATORIU, altfel linker error!",
    trap: "Spre deosebire de orice altă metodă '= 0', un destructor virtual pur TREBUIE să aibă corp definit '{}', deoarece subclasele îl apelează automat în lanțul de distrugere!"
  },

  // ================= DOMENIUL E: OPERATORI & FRIEND =================
  {
    id: "fc-50",
    conceptId: "POO-21",
    category: "Operatori & friend",
    term: "Funcții și clase friend",
    source: "Curs 2, s9–s12 · Curs 4, s7 · V1 Q2, Q5 · V2 Q5",
    prompt: "Ce drepturi și ce restricții are o funcție sau o clasă declarată 'friend'?",
    definition: "'friend' acordă unei funcții externe (sau unei alte clase) acces direct la membrii private și protected ai clasei care o declară.",
    points: [
      "Funcția friend NU este membră a clasei: nu se definește cu 'Clasa::', nu se apelează cu '.', NU are pointer 'this' și NU poate fi 'const' la final.",
      "Prietenia NU se moștenește, NU este tranzitivă (A friend B, B friend C =/=> A friend C) și NU este reciprocă (A friend B =/=> B friend A).",
      "Obligatorie pentru supradefinirea operatorilor '<<' și '>>', și cerută explicit în Test v1 Q2 pentru 'operator=='."
    ],
    code: "class Complex {\n  double re, im;\n  friend bool operator==(const Complex& a, const Complex& b);\n};",
    trap: "La implementarea funcției în afara clasei NU se mai scrie cuvântul 'friend' și NICI prefixul 'Complex::'!"
  },
  {
    id: "fc-51",
    conceptId: "POO-22",
    category: "Operatori & friend",
    term: "Supradefinirea operatorilor: reguli & operatori interziși",
    source: "Curs 3, s2–s4, s11, s14",
    prompt: "Ce operatori NU pot fi supradefiniți în C++ și când este obligatorie implementarea ca funcție membră vs. friend?",
    definition: "Supradefinirea operatorilor oferă o sintaxă naturală pentru tipurile definite de utilizator, fără a schimba regulile gramaticale ale limbajului.",
    points: [
      "NU se pot modifica: precedența, asociativitatea, numărul de operanzi (aritatea) și nu se pot inventa simboluri noi.",
      "Operatori INTERZIȘI la supradefinire (5): '::' (rezoluție), '.' (acces membru), '.*' (pointer la membru), '?:' (ternar), 'sizeof'.",
      "OBLIGATORIU funcții membre: '=', '[]', '()', '->'.",
      "OBLIGATORIU funcții friend (nemembre): '<<' și '>>' (deoarece primul operand este ostream / istream).",
      "Ca membru: op binar are 1 parametru (*this e stângul), op unar are 0 parametri. Ca friend: op binar are 2 parametri, op unar are 1 parametru."
    ],
    code: "// ++ prefixat vs postfixat (Curs 3, s7):\nOraExacta& operator++();          // ++x: returneaza *this (referinta)\nconst OraExacta operator++(int);  // x++: param dummy int, returneaza copia veche",
    trap: "Java NU permite supradefinirea operatorilor; în C++, cel puțin un operand al unui operator supradefinit trebuie să fie un tip definit de utilizator."
  },
  {
    id: "fc-52",
    conceptId: "POO-22",
    category: "Operatori & friend",
    term: "Categorii de valori: lvalue, prvalue, xvalue",
    source: "Curs 3, s6, s9",
    prompt: "Care este diferența dintre lvalue, prvalue și xvalue în C++?",
    definition: "Clasificarea expresiilor C++ după identitate (adresă în memorie) și durată de viață.",
    points: [
      "lvalue (locator value): localizează un obiect persistent în memorie, are identitate și adresă ('&x' e valid), poate sta în stânga lui '='.",
      "prvalue (pure rvalue): valoare temporară fără identitate și fără adresă accesibilă (ex: literali '42', expresia 'x + 1', obiecte temporare 'OraExacta(0,0,58)').",
      "xvalue (expiring value): are identitate, dar urmează să expire (folosită la transferul resurselor / move semantics)."
    ],
    code: "int x = 1;           // x este lvalue, 1 este prvalue\n// int* p = &(x + 1); // EROARE: (x + 1) este prvalue!\nconst Complex& r = Complex(1, 2); // prvalue se leaga DOAR la referinta const (sau &&)",
    trap: "Un prvalue (obiect temporar) NU poate fi transmis unui parametru 'T&' neconstant — motivul major pentru care punem 'const T&' la operator=!"
  },
  {
    id: "fc-53",
    conceptId: "POO-23",
    category: "Operatori & friend",
    term: "Operatorul de atribuire (operator=) în clase derivate",
    source: "Curs 3, s9–s10 · Curs 4, s7, s14 · V1/V2 Q2",
    prompt: "Care sunt cei 4 pași obligatorii în implementarea lui 'operator=' pentru o clasă derivată cu memorie dinamică?",
    definition: "Modifică un obiect DEJA EXISTENT atribuindu-i starea altui obiect. Este obligatoriu funcție membră și returnează 'Clasa&' (*this).",
    points: [
      "1. Verificarea autoatribuirii: 'if (this != &other)' — fără ea, 'a = a' își șterge propriul șir înainte să-l copieze!",
      "2. Apelul explicit al operatorului din clasa de bază: 'Base::operator=(other);' (sau '(Base&)(*this) = other;').",
      "3. Eliberarea memoriei dinamice vechi ('delete[] buf;') și alocarea + copierea profundă a noilor date.",
      "4. 'return *this;' (referință neconstantă, pentru a permite 'a = b = c;' și '++(a = b);')."
    ],
    code: "Angajat& Angajat::operator=(const Angajat& p) {\n  if (this != &p) {\n    Persoana::operator=(p);     // 2. partea din baza\n    setAngajator(p.angajator);  // 3. eliberare + realocare char*\n    salariu = p.salariu;\n  }\n  return *this;                 // 4. inlantuire\n}",
    trap: "Dacă operator= returnează 'Clasa' prin valoare în loc de 'Clasa&', se apelează inutil copy constructor-ul și expresii ca '++(oe1 = oe3)' modifică doar copia temporară!"
  },
  {
    id: "fc-54",
    conceptId: "POO-24",
    category: "Operatori & friend",
    term: "Operatorul de verificare a identității / egalității (operator==)",
    source: "Curs 3, s8, s11 · V1 Q2 (friend) · V2 Q2 (membru)",
    prompt: "Cum se declară 'operator==' ca funcție friend (Test v1 Q2) versus ca funcție membră (Test v2 Q2)?",
    definition: "Compară egalitatea de stare (toate atributele proprii + moștenite) a două obiecte, returnând 'bool' fără a modifica operanzii.",
    points: [
      "Varianta friend (Test v1 Q2): 'friend bool operator==(const T& a, const T& b);' — 2 parametri const&, FĂRĂ 'const' la final!",
      "Varianta membră (Test v2 Q2): 'bool operator==(const T& other) const;' — 1 parametru const&, CU 'const' obligatoriu la final!",
      "Pentru atribute 'char*', compararea se face cu 'strcmp(s1, s2) == 0' (după verificarea cazurilor NULL), NICIODATĂ cu 's1 == s2'!"
    ],
    code: "// V1 Q2 (friend):\nfriend bool operator==(const AntrenamentCardio& a, const AntrenamentCardio& b);\n\n// V2 Q2 (functie membra):\nbool operator==(const VehiculCatB& other) const;",
    trap: "'s1 == s2' pe doi pointeri char* compară doar adresele din heap (aproape mereu diferite la deep copy), nu textul stocat!"
  },
  {
    id: "fc-55",
    conceptId: "POO-25",
    category: "Operatori & friend",
    term: "Operatorul de inserție în flux (operator<<)",
    source: "Curs 3, s12, s14 · Curs 4, s12 · Test v1 Q5 (explicit!)",
    prompt: "De ce trebuie supraîncărcat 'operator<<' ca funcție friend și cum afișăm polimorfic toate atributele într-o ierarhie?",
    definition: "Trimite reprezentarea textuală a obiectului către un flux de ieșire (cout, fișier etc.) și permite înlănțuirea afișărilor.",
    points: [
      "Primul operand este 'std::ostream&' (nu clasa noastră!) → OBLIGATORIU funcție friend / nemembră.",
      "Al doilea operand este 'const T&' (afișarea nu modifică obiectul).",
      "Returnează 'std::ostream&' ('return out;') pentru a permite 'cout << a << b;'.",
      "În ierarhii (V1 Q5): 'operator<<' pe clasa de bază poate delega la o metodă 'virtual void afiseaza(ostream&) const' suprascrisă în fiecare derivată!"
    ],
    code: "friend ostream& operator<<(ostream& out, const Antrenament& a) {\n  a.afiseaza(out); // apel polimorfic: afiseaza si atributele derivatei!\n  return out;\n}",
    trap: "Verifică întotdeauna pointerii 'char*' înainte de 'out << str': trimiterea unui 'char*' NULL direct în 'cout <<' produce undefined behavior / blocarea fluxului!"
  },
  {
    id: "fc-56",
    conceptId: "POO-25",
    category: "Operatori & friend",
    term: "Operatorul de extragere din flux (operator>>)",
    source: "Curs 3, s12, s14 · Test v2 Q5 (explicit!)",
    prompt: "Ce reguli critice de semnătură și de memorie are 'operator>>' la citirea unui obiect cu atribute dinamice?",
    definition: "Citește valori dintr-un flux de intrare (ex. cin) și populează toate atributele unui obiect existent.",
    points: [
      "Obligatoriu funcție friend: 'friend istream& operator>>(istream& in, Vehicul& v);'.",
      "Al doilea parametru este 'Vehicul&' NECONSTANT (deoarece îi modificăm starea!).",
      "Pentru atribute 'char*' sau vectori dinamici: se citește într-un buffer temporar, se eliberează memoria veche cu 'delete[]' și se alocă exact 'new char[strlen(buf) + 1]'.",
      "Returnează 'istream&' ('return in;') pentru înlănțuirea 'cin >> v1 >> v2;'."
    ],
    code: "istream& operator>>(istream& in, Vehicul& v) {\n  char buf[256];\n  in >> buf;\n  delete[] v.marca; // obligatoriu eliberam memoria veche!\n  v.marca = new char[strlen(buf) + 1];\n  strcpy(v.marca, buf);\n  return in;\n}",
    trap: "1) Nu pune 'const' pe al doilea parametru! 2) Nu face 'in >> v.marca' direct pe un pointer NULL sau subdimensionat — citește întâi într-un buffer sigur!"
  },

  // ================= DOMENIUL F: EXCEPȚII & C++ AVANSAT =================
  {
    id: "fc-57",
    conceptId: "POO-26",
    category: "Excepții & C++ Avansat",
    term: "Design by Contract (assert) vs. Defensive Programming",
    source: "Curs 7, s2–s4",
    prompt: "Care este diferența dintre precondiții, postcondiții, invarianți și când folosim assert() vs. excepții?",
    definition: "Două filozofii complementare pentru tratarea erorilor interne (bug-uri de programare) vs. erorilor externe (input/mediu).",
    points: [
      "Precondiții: adevărate ÎNAINTE de apel (responsabilitatea apelantului). Postcondiții: adevărate DUPĂ apel (responsabilitatea obiectului). Invarianți: consistența internă a obiectului.",
      "Design by Contract & assert() (<assert.h>): pentru ERORI INTERNE (bugs) ce nu pot fi amânate — oprește imediat execuția programului pentru remedierea codului.",
      "Defensive Programming & Excepții (try/throw/catch): pentru ERORI EXTERNE / reguli de business (input invalid, resurse/limite depășite) ce pot fi propagate și tratate la alt nivel."
    ],
    code: "double computeAverage(double* data, int dim) {\n  assert(dim > 0); // eroare interna de programare daca dim <= 0\n  // ...\n}",
    trap: "La suprascrierea în derivate (LSP): precondițiile pot fi doar slăbite, postcondițiile doar întărite, iar invarianții păstrați intact!"
  },
  {
    id: "fc-58",
    conceptId: "POO-26",
    category: "Excepții & C++ Avansat",
    term: "Mecanismul try / throw / catch & Stack Unwinding",
    source: "Curs 7, s4–s7 · V1/V2 Q7 (explicit!)",
    prompt: "Cum funcționează propagarea unei excepții și ce se întâmplă cu memoria pe stack vs. heap în timpul stack unwinding?",
    definition: "Mecanism C++ care separă codul fluxului normal de cel de tratare a erorilor, transferând controlul de la 'throw' la primul bloc 'catch' compatibil.",
    points: [
      "'try { ... }' încadrează apelurile riscante; 'throw expr;' semnalează eroarea; 'catch (const Ex& e) { ... }' o rezolvă.",
      "Stack Unwinding: la aruncarea unei excepții, compilatorul apelează AUTOMAT destructorii tuturor obiectelor locale de pe STACK din funcțiile părăsite.",
      "Obiectele alocate brut cu 'new' pe HEAP NU sunt eliberate automat la excepție (risc de memory leak dacă nu sunt încapsulate RAII!).",
      "Blocurile 'catch' multiple se scriu în ordine de la clasa de excepție cea mai DERIVATĂ la cea mai GENERALĂ (std::exception)."
    ],
    code: "try {\n  firma.adaugaInchiriere(&sofer, v1);\n  firma.adaugaInchiriere(&sofer, v2); // arunca exceptie!\n} catch (const std::runtime_error& e) {\n  cerr << e.what() << endl;\n} catch (const std::exception& e) {\n  cerr << e.what() << endl;\n}",
    trap: "Prinde MEREU excepțiile prin referință constantă 'catch (const std::exception& e)' — prinderea prin valoare produce object slicing!"
  },
  {
    id: "fc-59",
    conceptId: "POO-26",
    category: "Excepții & C++ Avansat",
    term: "Ierarhia std::exception & Excepții customizabile (noexcept)",
    source: "Curs 7, s5, s7 · V1/V2 Q7",
    prompt: "Care sunt principalele clase din <stdexcept> și cum se scrie o clasă proprie de excepție?",
    definition: "std::exception este clasa de bază a tuturor excepțiilor standard C++, oferind metoda virtuală 'what()'.",
    points: [
      "Erori limbaj/runtime directe: std::bad_alloc (new eșuat), std::bad_cast (dynamic_cast pe referință), std::bad_typeid (typeid pe pointer NULL).",
      "std::logic_error: invalid_argument, out_of_range, length_error, domain_error.",
      "std::runtime_error: overflow_error, range_error (și erori de execuție/stare).",
      "Excepție custom: derivă public din 'std::exception' și suprascrie 'const char* what() const noexcept override' ('noexcept' garantează că funcția nu aruncă ea însăși excepții)."
    ],
    code: "class LimitaAntrenamenteEx : public std::exception {\npublic:\n  const char* what() const noexcept override {\n    return \"Antrenorul are deja 2 antrenamente!\";\n  }\n};",
    trap: "Dacă clasa custom de excepție alocă dinamic 'char* message' cu 'new char[...]', trebuie să implementeze și copy ctor + destructor (Rule of 3)!"
  },
  {
    id: "fc-60",
    conceptId: "POO-27",
    category: "Excepții & C++ Avansat",
    term: "Operatori de conversie: dynamic_cast, static_cast, const_cast, reinterpret_cast",
    source: "Curs 8, s2–s5 · V1/V2 Q7 (conexiune)",
    prompt: "Care este diferența dintre cei 4 operatori de cast din C++ și când eșuează dynamic_cast?",
    definition: "Operatori expliciți C++ care înlocuiesc cast-ul clasic C '(Tip)expr' cu verificări specifice la compilare sau la runtime.",
    points: [
      "dynamic_cast<Derived*>(basePtr): la RUNTIME, doar pe ierarhii polimorfice (minim o funcție virtuală!). Dacă obiectul nu este de tip Derived, returnează NULL (pe pointeri) sau aruncă std::bad_cast (pe referințe). Obligatoriu la downcasting din bază virtuală!",
      "static_cast<T>(expr): la COMPILARE, conversii nepolimorfice / numerice; NU face verificări la runtime la downcasting!",
      "const_cast<T*>(ptr): elimină/adaugă calificatorul const/volatile pe același tip de bază (modificarea unei variabile declarate inițial const dă undefined behavior!).",
      "reinterpret_cast<T*>(ptr): reinterpretează brut biții adresei/memoriei (nerecomandat)."
    ],
    code: "DerivedA* dp = dynamic_cast<DerivedA*>(basePtr);\nif (dp != NULL) {\n  dp->metodaSpecifica();\n}",
    trap: "În design OOP bun (Q1/Q7), o metodă virtuală în clasa de bază este preferabilă folosirii repetate de dynamic_cast (respectă Open-Closed Principle)!"
  },
  {
    id: "fc-61",
    conceptId: "POO-27",
    category: "Excepții & C++ Avansat",
    term: "RTTI (typeid), decltype & Inițializare uniformă {}",
    source: "Curs 5, s12",
    prompt: "Cum diferă 'typeid' de 'decltype' și ce avantaj aduce inițializarea uniformă '{}'?",
    definition: "Instrumente C++ pentru inspecția tipurilor (la runtime vs. compilare) și inițializarea sigură fără conversii cu pierdere.",
    points: [
      "typeid(expr) (<typeinfo>): RTTI (la RUNTIME) — returnează 'const std::type_info&' cu '.name()'; pentru 'Percutie* p = new Toba();', 'typeid(*p)' identifică 'Toba', iar 'typeid(p)' identifică 'Percutie*'. Nu se poate supradefini.",
      "decltype(expr): la COMPILARE — deduce tipul exact al unei entități sau expresii fără a evalua expresia ('decltype(x) y;', 'decltype((x))' produce 'int&').",
      "Inițializarea uniformă '{}': sintaxă unitară pentru variabile, atribute, vectori dinamici ('new int[3]{1,2,3}') care INTERZICE narrowing conversions ('int x{1.6};' → eroare!)."
    ],
    code: "Percutie* p = new Toba();\ncout << typeid(*p).name(); // Toba (la runtime, daca Percutie e polimorfica)\nint x{1};                  // OK\n// int y{1.6};             // EROARE: narrowing conversion!",
    trap: "Aplicarea 'typeid(*p)' atunci când pointerul polimorfic 'p' este NULL aruncă excepția standard 'std::bad_typeid'!"
  },
  {
    id: "fc-62",
    conceptId: "POO-05",
    category: "Fundamente & Memorie",
    term: "Membri static, funcții inline, namespace & #pragma once",
    source: "Curs 1, s9 · Curs 2, s4–s6 · Curs 4, s10",
    prompt: "Cum funcționează atributele/metodele 'static' într-o clasă și ce rezolvă 'inline', 'namespace' și '#pragma once'?",
    definition: "Mecanisme C++ de organizare a memoriei la nivel de clasă, optimizare la compilare/linkare și prevenire a coliziunilor/redefinirilor.",
    points: [
      "Atribute static: o singură copie comună tuturor instanțelor (în BSS/Data, durata de viață a programului); necesită definire în afara clasei ('int Sensor::counter = 0;') sau 'inline static' (C++17).",
      "Metode static: se apelează cu 'Sensor::getCount()' chiar înainte de a exista obiecte; accesează DOAR membri statici, nu au 'this' și nu pot fi 'const' sau 'virtual'.",
      "inline: sugerează expansiunea apelului la compilare și permite includerea aceleiași definiții de funcție din header în mai multe fișiere .cpp fără linker error.",
      "namespace: regiune declarativă contra coliziunilor de nume. '#pragma once': previne includerea multiplă și redefinirea claselor din fișierele header (.h)."
    ],
    code: "class Sensor {\n  static int counter;\npublic:\n  static int getCount() { return counter; }\n};\nint Sensor::counter = 0; // definire globala obligatorie (pre-C++17)",
    trap: "Dacă uiți 'int Sensor::counter = 0;' în afara clasei (fără inline static), codul compilează, dar eșuează la LINK-EDITARE (undefined reference)!"
  },
  {
    id: "fc-63",
    conceptId: "POO-27",
    category: "Excepții & C++ Avansat",
    term: "Programare generică: Funcții și Clase template",
    source: "Curs 8, s6–s14 (Secțiunea 5 din .md)",
    prompt: "Cum funcționează template-urile în C++ și ce restricții au față de funcțiile virtuale și fișierele header?",
    definition: "Șabloane parametrizate după tip ('template <typename T>') sau valori constante ('template <int N>') care generează cod specializat la compilare.",
    points: [
      "Polimorfism la compilare (compilare la cerere): codul se generează doar pentru tipurile cu care template-ul este efectiv instanțiat.",
      "NU se pot crea funcții virtuale template (VTABLE are dimensiune fixă la compilare!).",
      "Fiecare specializare ('f<int>' vs 'f<double>') are propria copie separată a variabilelor/atributelor 'static'!",
      "Poate modela inclusiv recursivitate la compilare (metaprogramare, ex: 'Factorial<N>' cu specializarea de bază 'template<> class Factorial<0>')."
    ],
    code: "template <typename T, int dim = 10>\nT sum(const T* vec) {\n  T s(0);\n  for (int i = 0; i < dim; i++) s = s + vec[i];\n  return s;\n}",
    trap: "Pentru ca o clasă proprie (ex. Complex) să poată instanția un container 'Vector<Complex>', ea trebuie să implementeze operatorii/constructorii folosiți în template (ctor default, copy ctor, op=, op<<)!"
  },
  {
    id: "fc-64",
    conceptId: "POO-27",
    category: "Arhitectură & SOLID",
    term: "Design Patterns (GoF) & Complexitate Ciclomatică",
    source: "Curs 7, s8–s10 · Curs 9, s2–s22 (Secțiunea 5 din .md)",
    prompt: "Cum se împart șabloanele de proiectare GoF din Cursul 9 și cum se calculează complexitatea ciclomatică în testarea white-box?",
    definition: "Soluții arhitecturale reutilizabile pentru probleme recurente de design OOP și metrici de testare a structurii codului.",
    points: [
      "Creational (crearea obiectelor): Singleton (instanță unică), Builder (evită 2^N ctors), Factory Method (ctor 'virtual'), Abstract Factory (familii de obiecte), Prototype (clone polimorfic).",
      "Structural (compoziție/ierarhii): Adapter (traduce interfața), Proxy (intermediar/lazy), Facade (simplifică subsistem), Flyweight (partajează stare), Composite (arbore obiecte), Decorator (comportament la runtime), Bridge (decuplează abstractizarea de implementare).",
      "Behavioral (interacțiune): Observer, Memento, Strategy, State, Template Method, Iterator, Mediator, Interpreter, Visitor, Command, Chain of Responsibility.",
      "Complexitate ciclomatică (Curs 7, s9): M = E - N + 2P pe Control Flow Graph (nr. căi independente; limită sus pt branch coverage, jos pt path coverage)."
    ],
    code: "// Prototype vs Copy Constructor (Curs 9, s7):\n// Base* copy = new Base(*b); // gresit: doar partea din baza!\nBase* copy = b->clone();      // corect: clonare polimorfica a intregului obiect!",
    trap: "În clasele de sistem din V1/V2 (SalaFitness / FirmaInchirieri), coordonarea centralizată seamănă cu Mediator, iar interșanjabilitatea tipurilor cu Strategy."
  }
];
