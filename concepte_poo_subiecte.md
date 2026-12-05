---
schema_version: "1.0"
document_type: "oop_exam_concept_knowledge_base"
target_consumer: "agent_carbon"
language: "ro"
programming_language: "C++ (C++11 / C++17)"
course_title: "Programare Orientată pe Obiecte (POO)"
course_instructor: "Andra Băltoiu (ED206)"
exam_date: "2025-11-25"
exam_variants_analyzed:
  - id: "V1"
    file: "POOq/1.jpeg"
    title: "Test v1"
    domain: "Sistem de gestionare sală de fitness (antrenamente și instructori)"
    max_points: 20
  - id: "V2"
    file: "POOq/2.jpeg"
    title: "Test v2"
    domain: "Sistem de gestionare firmă de închirieri auto (vehicule și șoferi)"
    max_points: 20
course_pdfs_analyzed:
  - "POOq/OOP_curs1_2026.pdf" # 16 slide-uri
  - "POOq/OOP_curs2_2026.pdf" # 13 slide-uri
  - "POOq/OOP_curs3_2026.pdf" # 14 slide-uri
  - "POOq/OOP_curs4_2026.pdf" # 15 slide-uri
  - "POOq/OOP_curs5_2026.pdf" # 12 slide-uri
  - "POOq/OOP_curs6_2026.pdf" # 13 slide-uri
  - "POOq/OOP_curs7_2026.pdf" # 11 slide-uri
  - "POOq/OOP_curs8_2026.pdf" # 14 slide-uri
  - "POOq/OOP_curs9_2026.pdf" # 22 slide-uri
total_slides_analyzed: 130
core_concepts_extracted: 27
direct_exam_course_range: "Curs 1 – Curs 7"
adjacent_course_range: "Curs 8 – Curs 9"
---

# Bază de Cunoștințe POO (C++): Conceptele din Test v1 și Test v2 corelate cu Cursurile 1–9

> **Notă de proiectare pentru Agentul Carbon:** Acest fișier agregă, normalizează și leagă exhaustiv toate conceptele de Programare Orientată pe Obiecte (POO / OOP) identificate în cele două variante de test (`POOq/1.jpeg` – **Test v1** și `POOq/2.jpeg` – **Test v2**) cu teoria, regulile exacte, convențiile de cod și exemplele oficiale din cele 9 cursuri PDF (`OOP_curs1_2026.pdf` – `OOP_curs9_2026.pdf`). Structura este deterministă (ID-uri stabile `POO-01`..`POO-27`, surse exacte tip `Curs X, sY`, capcane/distractori expliciți și mapări bidirecționale) pentru a facilita parsarea automată, generarea de întrebări/quiz-uri, bareme de corectare sau generarea de variante noi echivalente.

---

## 0. Ghid de Parsare & Dezambiguizări Critice (Context pentru Agent)

Înainte de a procesa conceptele sau a genera întrebări/evaluări din acest document, agentul downstream trebuie să țină cont de următoarele **convenții și dezambiguizări specifice cursului și subiectelor**:

1. **Dezambiguizare terminologică — „Suprascriere” vs. „Supradefinire / Supraîncărcare”:**
   - În enunțul ambelor variante la **Q5** apare formularea *„Suprascrieți operatorul de inserție / extragere”*.
   - În teoria oficială a cursului (**Curs 3, s2–s12** și **Curs 5, s4**), operatorii (`<<`, `>>`, `=`, `==`, `+` etc.) se **supradefinesc / supraîncarcă (overload)** — polimorfism static la compilare — iar **suprascrierea (override)** se aplică exclusiv **metodelor `virtual`** într-o ierarhie de moștenire (polimorfism dinamic la runtime).
   - **Regulă pentru agent:** La analiza Q5, mapează cerința la **Supradefinirea operatorilor `<<` / `>>` ca funcții `friend`** (`POO-25`), dar **păstrează distincția strictă** în întrebările teoretice (`POO-12`).
2. **Dezambiguizare terminologică — „Operatorul de verificare a identității” (Q2):**
   - Ambele variante cer la Q2 includerea *„operatorului de atribuire și cel de verificare a identității”* (`friend` în V1, funcție membră în V2).
   - Corelat cu **Curs 3, s8** (unde `operator==` este prezentat paralel ca funcție membră și ca funcție `friend`) și **Curs 3, s11**, această cerință desemnează **`operator==`** (compararea egalității semantice a două obiecte pe baza atributelor lor).
   - **Atenție la distincția conceptuală:** Verificarea identității de adresă în memorie (`if (this != &sursa)`) apare separat în interiorul `operator=` pentru prevenirea autoatribuirii (**Curs 3, s10**).
3. **Dezambiguizare constrângere Q1 — „Fiecare clasă cel puțin un atribut” vs. „Cel puțin o interfață”:**
   - În Q1 apar simultan două constrângeri: (1) arhitectura trebuie să conțină cel puțin o **clasă abstractă** și o **interfață**; (2) fiecare clasă trebuie să conțină cel puțin un atribut și o metodă (exceptând constructorii, destructorul și operatorii).
   - Conform **Curs 6, s3**, în C++ o **interfață** este definită explicit ca *„clasă fără atribute și cu toate metodele abstracte (`= 0`)”*, lucru ilustrat concret și în diagrama-model a profesoarei din **Curs 7, s11** (`IConnectable`, `ISwitchable`, `IControllable` nu au atribute, în timp ce clasa abstractă `Device` și clasele concrete `Door`, `Thermostat`, `Sistem` au atribute și metode).
   - **Regulă pentru agent:** Interfața rămâne fără atribute (respectând definiția din Curs 6), iar constrângerea de „cel puțin un atribut și o metodă” se aplică claselor propriu-zise (clasa abstractă, clasele derivate concrete și clasele de domeniu/sistem).
4. **Convenții de cod C++ specifice cursului:**
   - Profesoara folosește frecvent șiruri C alocate dinamic (`char*` cu `new char[strlen(src) + 1]`, `strcpy`, `delete[]`, `NULL`, plus funcțiile utilitare `setString`/`clearString` din **Curs 4, s6, s11**) și vectori dinamici de pointeri (`Base** vec = new Base*[n];`), în locul containerelor STL (`std::vector`, `std::string`) pentru a exersa explicit **Rule of 3**, alocarea dinamică și destructorii virtuali.
   - Standardul C++ folosit la curs include trăsături C++11/C++17: `override`, `final`, `= default`, `= delete`, inițializare implicită a membrilor în clasă (`int nr = 0;`, `char* s = NULL;`), delegating constructors, `inline static`, `noexcept`, `std::exception` / `<stdexcept>`.
   - După `delete p;` / `delete[] v;`, cursul recomandă explicit `p = NULL;` pentru evitarea **dangling pointers** (**Curs 1, s12**; **Curs 2, s4**).
5. **Alinierea cronologică cu programa:**
   - Testele v1 și v2 (data: `25.11.2025`, corespunzător testului din ~săptămâna 10, conform **Curs 1, s2**) acoperă direct materia din **Cursurile 1–7**.
   - **Cursurile 8 și 9** (Operatori de conversie/RTTI, Template-uri, Design Patterns GoF) au fost analizate integral și sunt mapate în Secțiunea 5 (atât conexiunile indirecte relevante, cât și lista conceptelor neacoperite în cele 2 variante de test).

---

## 1. Transcrierea Completă & Analiza Comparativă a celor 2 Variante

### 1.1. Varianta 1 — `POOq/1.jpeg` (`Test v1`, 25.11.2025)

> *Notă transcriere:* Marginea dreaptă a fotografiei `1.jpeg` taie 1–5 caractere la capătul unor rânduri; secvențele reconstruite cu certitudine de 100% prin comparație directă cu șablonul identic din `2.jpeg` sunt marcate între paranteze drepte `[...]`.

**Context (Enunț de domeniu):**
> O sală de fitness dorește un sistem prin care să gestioneze antrenamentele pe care le pune la dispoziție și instructorii angajați. Momentan, sala oferă antrenamente cardio și de forță, dar intenționează să își diversifice oferta [în] viitor. Instructorii pot avea calificare pentru unul sau ambele tipuri de antrenamente. Sistemul trebuie să perm[ită] adăugarea/ștergerea unui număr de antrenamente diferite și atribuirea acestora câte unui instructor. Planific[area] (orarul) antrenamentelor **nu** este necesară.

**Cerințe (Total: 20p):**
1. **(6p)** Propuneți o arhitectură de clase care modelează sistemul pentru sala de fitness. Desenați o diagramă [care] să reprezinte clasele și relațiile dintre ele (agregare, compoziție, moștenire). Menționați, pentru fiecare clasă:
   - a. atributele și nivelul de vizibilitate al acestora
   - b. metodele, nivelul de vizibilitate al acestora și tipul lor (virtuale/ne-virtuale, suprascrise)
   - c. clasele/interfețele pe care le moștenesc/implementează și tipul moștenirii (după caz).
   - **Constrângeri:**
     - Arhitectura trebuie să conțină cel puțin o clasă abstractă și o interfață.
     - Fiecare clasă trebuie să conțină cel puțin un atribut și o metodă (exceptând constructorii, destru[ctorul și] operatorii). Clasele derivate trebuie să conțină cel puțin un atribut și o metodă în plus față de cele m[oștenite].
2. **(3p)** Alegeți din arhitectura propusă o clasă derivată, concretă, și scrieți **declararea** completă a acesteia. Declararea trebuie să includă operatorul de atribuire și cel de verificare a identității, declarat ca funcție frien[d].
3. **(2p)** Pentru clasa identificată la punctul precedent, scrieți implementarea constructorului cu parametr[i. Scrieți o] secvență (în `main()`) în care utilizați constructorul pentru crearea unui obiect din respectiva clasă.
4. **(2p)** Scrieți constructorul de copiere pentru o clasă, alta decât cea de la punctele anterioare, implem[entat ca] constructor care deleagă.
5. **(2p)** Suprascrieți operatorul de inserție, pentru a putea afișa toate atributele unui antrenament.
6. **(2p)** Scrieți o secvență de cod (în `main()`) în care apelați o metodă suprascrisă într-una din clasele [derivate, prin] intermediul unui pointer la un obiect de tipul clasei de bază abstracte din care s-a făcut derivarea.
7. **(3p)** Un antrenor nu poate avea mai mult de două antrenamente, altfel se aruncă o excepție. Scrieț[i metoda care] face adăugarea antrenamentelor în sistem și o secvență (în `main()`) în care arătați cum este utiliza[tă metoda pentru a face adăugarea].

---

### 1.2. Varianta 2 — `POOq/2.jpeg` (`Test v2`, 25.11.2025)

**Context (Enunț de domeniu):**
> O firmă care închiriază mașini dorește un sistem care să gestioneze vehiculele din flotă și șoferii care vor să le închirieze. Firma deține vehicule din categoriile B și C, dar intenționează să-și diversifice oferta în viitor. Mașinile pot fi închiriate șoferilor care au permis pentru respectivele categorii. Sistemul trebuie să permită adăugarea/ștergerea unui număr de șoferi și să atribuie fiecăruia o mașină. Planificarea închirierilor **nu** este necesară, firma deține suficiente mașini.

**Cerințe (Total: 20p):**
1. **(6p)** Propuneți o arhitectură de clase care modelează sistemul pentru firma de închirieri auto. Desenați o diagramă care să reprezinte clasele și relațiile dintre ele (agregare, compoziție, moștenire). Menționați, pentru fiecare clasă:
   - a. atributele și nivelul de vizibilitate al acestora
   - b. metodele, nivelul de vizibilitate al acestora și tipul lor (virtuale/ne-virtuale, suprascrise)
   - c. clasele/interfețele pe care le moștenesc/implementează și tipul moștenirii (după caz).
   - **Constrângeri:**
     - Arhitectura trebuie să conțină cel puțin o clasă abstractă și o interfață.
     - Fiecare clasă trebuie să conțină cel puțin un atribut și o metodă (exceptând constructorii, destructorul și operatorii). Clasele derivate trebuie să conțină cel puțin un atribut și o metodă în plus față de cele moștenite.
2. **(3p)** Alegeți din arhitectura propusă o clasă derivată, concretă și scrieți **declararea** completă a acesteia. Declararea trebuie să includă operatorul de atribuire și cel de verificare a identității, declarat ca funcție membră.
3. **(2p)** Pentru clasa identificată la punctul precedent, scrieți implementarea constructorului cu parametri. Scrieți o secvență (în `main()`) în care utilizați constructorul pentru crearea unui obiect din respectiva clasă.
4. **(2p)** Pentru o clasă derivată din clasa abstractă, scrieți implementarea destructorului.
5. **(2p)** Suprascrieți operatorul de extragere, pentru a citi de la tastatură valori pentru toate atributele unui vehicul și popularea obiectului cu respectivele valori.
6. **(2p)** Scrieți o secvență de cod (în `main()`) în care apelați o metodă suprascrisă într-una din clasele derivate, prin intermediul unui pointer la un obiect de tipul clasei de bază abstracte din care s-a făcut derivarea.
7. **(3p)** Un șofer poate închiria cel mult o mașină, altfel se aruncă o excepție. Scrieți metoda care face adăugarea unei închirieri în sistem și o secvență (în `main()`) în care arătați cum este utilizată metoda pentru a face adăugarea.

---

### 1.3. Tabel Comparativ Structural (V1 vs. V2)

| Item | Punctaj | Pondere | Comun (V1 & V2) | Specific Test v1 (`1.jpeg`) | Specific Test v2 (`2.jpeg`) | Concepte Primare |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| **Q1** | 6p | 30% | Proiectare arhitectură + diagramă UML/curs (agregare, compoziție, moștenire), vizibilitate atribute/metode, tip metode, tip moștenire, min. 1 clasă abstractă + 1 interfață, extensibilitate viitoare (OCP) | Domeniu: Sală fitness (`Antrenament`, Cardio/Forță, `Instructor`, `SalaFitness`); adăugare/ștergere antrenamente | Domeniu: Închirieri auto (`Vehicul`, Cat. B/C, `Sofer`, `FirmaInchirieri`); adăugare/ștergere șoferi | `POO-01`, `POO-02`, `POO-06`, `POO-07`, `POO-08`, `POO-09`, `POO-10`, `POO-12`, `POO-13`, `POO-14` |
| **Q2** | 3p | 15% | Declarare completă clasă derivată concretă + `operator=` + `operator==` + Rule of 0/3 | `operator==` declarat ca **funcție `friend`** | `operator==` declarat ca **funcție membră** | `POO-02`, `POO-03`, `POO-16`, `POO-21`, `POO-22`, `POO-23`, `POO-24` |
| **Q3** | 2p | 10% | Implementare constructor cu parametri (apel bază în lista de inițializare) + instanțiere în `main()` | Pe clasa derivată aleasă la Q2 (ex. `AntrenamentCardio`) | Pe clasa derivată aleasă la Q2 (ex. `Autoturism` / `VehiculCatB`) | `POO-03`, `POO-04`, `POO-05`, `POO-17` |
| **Q4** | 2p | 10% | Gestionare ciclu de viață obiect (special member function) | **Constructor de copiere** implementat ca **constructor care deleagă** (pentru o altă clasă) | **Implementarea destructorului** pentru o clasă derivată din clasa abstractă | V1: `POO-18`, `POO-19` <br> V2: `POO-05`, `POO-20` |
| **Q5** | 2p | 10% | Supradefinire operator de flux (`iostream`) ca funcție `friend` | **Operator de inserție (`operator<<`)** — afișarea tuturor atributelor unui antrenament | **Operator de extragere (`operator>>`)** — citirea de la tastatură și popularea unui vehicul | `POO-03`, `POO-05`, `POO-21`, `POO-22`, `POO-25` |
| **Q6** | 2p | 10% | Secvență `main()` — polimorfism dinamic (apel metodă suprascrisă prin pointer la clasa de bază abstractă) | Pointer `Antrenament*` → obiect concret (`Cardio`/`Forta`) | Pointer `Vehicul*` → obiect concret (`CatB`/`CatC`) | `POO-05`, `POO-10`, `POO-11`, `POO-12`, `POO-13`, `POO-15`, `POO-20` |
| **Q7** | 3p | 15% | Metodă de business în sistem cu aruncare de excepție (`throw`) + utilizare în `main()` (`try`/`catch`) | Limită: max. **2 antrenamente** / antrenor | Limită: max. **1 mașină** / șofer | `POO-03`, `POO-05`, `POO-26`, *(opțional `POO-27`)* |

---

## 2. Matricea de Trasabilitate: Concept ↔ Cursuri PDF ↔ Subiecte

| Concept ID | Denumire Concept | Categorie | Surse Oficiale din Cursuri (PDF + Slide) | Apariție V1 | Apariție V2 | Tip Apariție | Dificultate |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `POO-01` | Clase, obiecte, încapsulare, abstractizare, interfață vs. implementare | A. Fundamente | Curs 1 (s4, s7–s8) | Q1, Q2, Q3 | Q1, Q2, Q3 | Explicit | Ușor |
| `POO-02` | Modificatori de vizibilitate (`private`, `protected`, `public`) | A. Fundamente | Curs 1 (s7); Curs 4 (s4, s6) | Q1a, Q1b, Q2 | Q1a, Q1b, Q2 | Explicit | Ușor |
| `POO-03` | Calificatorul `const` (metode, parametri `const T&`, obiecte) și tipul referință (`&`) | A. Fundamente | Curs 1 (s10–s11); Curs 2 (s2, s7); Curs 3 (s5, s9, s11–s12, s14) | Q2, Q3, Q4, Q5, Q7 | Q2, Q3, Q5, Q7 | Implicit-Obligatoriu | Mediu |
| `POO-04` | Pointerul `this` și operatorul de rezoluție `::` | A. Fundamente | Curs 1 (s7, s9, s13); Curs 3 (s9–s10); Curs 4 (s8, s14) | Q2, Q3, Q4 | Q2, Q3, Q4 | Implicit-Obligatoriu | Ușor |
| `POO-05` | Alocare dinamică (`new`, `delete`, `new[]`, `delete[]`, `NULL`) & Memory Management | A. Fundamente | Curs 1 (s12, s15–s16); Curs 4 (s6, s11–s14) | Q1, Q3, Q4, Q5, Q6, Q7 | Q1, Q3, Q4, Q5, Q6, Q7 | Implicit-Obligatoriu | Mediu |
| `POO-06` | Agregare vs. Compoziție (relația HAS-A / HAS-MANY) | B. Arhitectură | Curs 2 (s12–s13); Curs 4 (s2–s4, s10–s12); Curs 7 (s11) | Q1 | Q1 | Explicit | Mediu |
| `POO-07` | Moștenire (IS-A), tipuri de derivare (`public`/`protected`/`private`), moștenire multiplă & Diamond Problem | B. Arhitectură | Curs 1 (s8); Curs 4 (s2–s10); Curs 5 (s8–s9) | Q1c, Q2, Q3 | Q1c, Q2, Q3, Q4 | Explicit | Mediu–Avansat |
| `POO-08` | Principii SOLID (SRP, OCP, LSP, ISP, DIP) & Loose Coupling / Dependency Injection | B. Arhitectură | Curs 1 (s8); Curs 4 (s4, s9); Curs 6 (s6–s7, s11–s13); Curs 7 (s3) | Q1, Q6 | Q1, Q6 | Implicit-Arhitectural | Avansat |
| `POO-09` | Diagrame de clase și notația arhitecturală a cursului | B. Arhitectură | Curs 1 (s4); Curs 4 (s2–s3, s11); Curs 6 (s9); Curs 7 (s11) | Q1 | Q1 | Explicit | Mediu |
| `POO-10` | Funcții `virtual`, Early Binding (static) vs. Late Binding (dinamic), Tip static vs. Tip dinamic | C. Polimorfism | Curs 5 (s2–s4, s7) | Q1b, Q6 | Q1b, Q6 | Explicit | Mediu |
| `POO-11` | Mecanismul intern VTABLE și VPTR | C. Polimorfism | Curs 5 (s5–s7); Curs 6 (s4) | Q6 | Q6 | Implicit-Conceptual | Avansat |
| `POO-12` | Suprascriere (`override`) vs. Redefinire (name hiding) vs. Supraîncărcare (`overload`) & `final` | C. Polimorfism | Curs 1 (s6, s8); Curs 4 (s8); Curs 5 (s2, s4, s10–s11) | Q1b, Q2, Q6 | Q1b, Q2, Q6 | Explicit | Mediu |
| `POO-13` | Clase abstracte și funcții virtuale pure (`= 0`) | C. Polimorfism | Curs 6 (s2, s5, s8–s9); Curs 7 (s11) | Q1, Q2, Q6 | Q1, Q2, Q4, Q6 | Explicit | Mediu |
| `POO-14` | Interfețe în C++ și comparația Clasă Abstractă vs. Interfață | C. Polimorfism | Curs 6 (s3–s4, s6–s11); Curs 7 (s11) | Q1 | Q1 | Explicit | Mediu |
| `POO-15` | Subtyping, Upcasting, Object Slicing și apel polimorfic prin pointer la baza abstractă | C. Polimorfism | Curs 4 (s4, s9, s14–s15); Curs 5 (s3–s7); Curs 6 (s2–s5) | Q1, Q6, Q7 | Q1, Q6, Q7 | Explicit | Mediu |
| `POO-16` | Declararea completă a unei clase derivate concrete, `= default`/`= delete` & Rule of 0/3/5 | D. Ciclu de viață | Curs 1 (s7, s14–s16); Curs 2 (s3); Curs 3 (s14); Curs 4 (s6–s7, s11–s14) | Q2 | Q2 | Explicit | Mediu |
| `POO-17` | Constructori (default, cu parametri), liste de inițializare și construirea ierarhiilor | D. Ciclu de viață | Curs 1 (s14); Curs 2 (s3, s8); Curs 4 (s5–s7, s12–s13); Curs 5 (s8–s9) | Q2, Q3 | Q2, Q3 | Explicit | Mediu |
| `POO-18` | Constructorul de copiere (Deep Copy vs. Shallow Copy) | D. Ciclu de viață | Curs 1 (s15–s16); Curs 3 (s10); Curs 4 (s6–s7, s12–s13) | Q2, Q4 | Q2 | Explicit (V1) / Implicit (V2) | Mediu |
| `POO-19` | Constructori care deleagă (Delegating Constructors) | D. Ciclu de viață | Curs 2 (s8) | **Q4** | — | Explicit (doar V1) | Avansat |
| `POO-20` | Destructori, Destructori Virtuali, Destructori Virtuali Puri & ordinea distrugerii | D. Ciclu de viață | Curs 1 (s16); Curs 4 (s6–s7, s13–s14); Curs 5 (s7); Curs 6 (s3–s4) | Q1, Q2, Q6 | Q1, Q2, **Q4**, Q6 | Explicit (V2) / Implicit (V1) | Mediu–Avansat |
| `POO-21` | Funcții și clase `friend` (proprietăți și limitări) | E. Operatori & `friend` | Curs 2 (s9–s12); Curs 3 (s4–s5, s8, s12, s14); Curs 4 (s7) | Q2, Q5 | Q5 | Explicit | Mediu |
| `POO-22` | Reguli generale de supradefinire a operatorilor & Categorii de valori (`lvalue`/`prvalue`/`xvalue`) | E. Operatori & `friend` | Curs 3 (s2–s6, s9, s14) | Q2, Q5 | Q2, Q5 | Implicit-Obligatoriu | Mediu |
| `POO-23` | Operatorul de atribuire (`operator=`) în clase simple și derivate | E. Operatori & `friend` | Curs 3 (s9–s10, s14); Curs 4 (s6–s7, s9, s12–s14) | Q2 | Q2 | Explicit | Mediu–Avansat |
| `POO-24` | Operatorul de verificare a identității / egalității (`operator==` — `friend` vs. membru) | E. Operatori & `friend` | Curs 3 (s8, s11) | **Q2 (`friend`)** | **Q2 (membru)** | Explicit | Mediu |
| `POO-25` | Operatorii de inserție (`operator<<`) și extragere (`operator>>`) | E. Operatori & `friend` | Curs 1 (s5); Curs 3 (s12, s14); Curs 4 (s11–s12) | **Q5 (`<<`)** | **Q5 (`>>`)** | Explicit | Mediu |
| `POO-26` | Tratarea erorilor și Excepții (`try`/`throw`/`catch`, `std::exception`, excepții custom, `assert`, DbC) | F. Excepții | Curs 7 (s2–s7) | Q7 | Q7 | Explicit | Mediu–Avansat |
| `POO-27` | Conversii de tip (`dynamic_cast`, `static_cast`) și RTTI (`typeid`) — *Conexiune opțională* | G. Extinderi (Curs 8) | Curs 5 (s12); Curs 8 (s2–s5) | Q7 *(opțional)* | Q7 *(opțional)* | Conex / Alternativ | Avansat |

---

## 3. Catalogul Complet al Conceptelor POO (Fișe Atomice)

### Domeniul A — Fundamente POO, Încapsulare & Gestionarea Memoriei

---

#### `POO-01`: Clase, Obiecte, Încapsulare și Abstractizare
- **Surse curs:** `OOP_curs1_2026.pdf` (s4, s7–s8)
- **Apariții examen:** V1 (Q1, Q2, Q3), V2 (Q1, Q2, Q3)
- **Teorie & Reguli din curs:**
  - **Programarea orientată pe obiecte (POO)** grupează datele (atribute) și operațiile care acționează asupra lor (metode/comportamente) în **obiecte**, mutând focusul din *spațiul soluției* (implementare/calculator) în *spațiul problemei* (modelarea domeniului aplicației).
  - **Clasă:** matriță pentru crearea obiectelor / tip de date definit de programator; separată în **interfață** (declararea clasei: atribute și prototipuri de metode) și **implementare** (definirea metodelor în afara clasei cu `Clasa::metoda()`).
  - **Obiect:** instanță concretă a unei clase; entitate autonomă definită de responsabilități care comunică prin mesaje (imperative, informative, interogatorii).
  - **Încapsulare:** gruparea datelor cu metodele aferente + simplificare prin micșorarea domeniului de vizibilitate și ascunderea detaliilor interne de implementare.
  - **Abstractizare:** gestionarea complexității punând accent pe **CE** face obiectul (interfața), nu pe **CUM** implementează intern.
  - **Recomandări de design din curs (Curs 1, s8):** obiecte cu cât mai puține responsabilități și dependențe; metode scurte (max. ~15 instrucțiuni, max. ~4 parametri); clase cu o singură responsabilitate (SRP).
- **Capcane / Distractori:**
  - Confundarea **declarării** unei clase (cerută explicit la Q2 — `class X { ... };`) cu **definirea/implementarea** metodelor în afara clasei (cerută la Q3, Q4).
  - Expunerea directă a atributelor ca `public` încalcă încapsularea.
  - C++ nu este „pure OOP” (are tipuri primitive `int`, `double`, scope global, structuri de control — spre deosebire de Smalltalk).

---

#### `POO-02`: Modificatori de Vizibilitate / Acces (`private`, `protected`, `public`)
- **Surse curs:** `OOP_curs1_2026.pdf` (s5, s7); `OOP_curs4_2026.pdf` (s4, s6)
- **Apariții examen:** V1 (Q1a, Q1b, Q2), V2 (Q1a, Q1b, Q2)
- **Teorie & Reguli din curs:**
  - În C++, membrii unei `class` sunt implicit **`private`**, iar membrii unei `struct` sunt implicit **`public`**.
  - **Tabelul oficial de accesibilitate (Curs 4, s4):**

| Modificator | În interiorul clasei | Din clasele derivate | Din exteriorul ierarhiei |
| :--- | :---: | :---: | :---: |
| **`private`** | Accesibil | Inaccesibil | Inaccesibil |
| **`protected`** | Accesibil | Accesibil | Inaccesibil |
| **`public`** | Accesibil | Accesibil | Accesibil |

  - **Reguli de proiectare în ierarhii:**
    - Atributele unei clase de bază (abstracte) destinate să fie accesate/folosite direct de clasele derivate se declară **`protected`** (sau `private` cu getters/setters `protected`/`public`).
    - Atributele specifice unei clase concrete (frunză în ierarhie) se declară **`private`**.
    - Metodele de interfață (contractul public, constructori, destructor, operatori) sunt în general **`public`**; metodele utilitare interne (ex. `setString`, `clearNume`) sunt **`private`** sau **`protected`** (dacă trebuie reutilizate de derivate, vezi `Percutie::setString` în Curs 4, s6).
- **Capcane / Distractori:**
  - Omiterea nivelului de vizibilitate la Q1a sau Q1b pierde puncte din barem.
  - A crede că o clasă derivată poate accesa direct membrii `private` ai clasei de bază (FALS — aceștia există în memoria obiectului derivat, dar sunt inaccesibili direct; se accesează doar prin constructorii/metodele `public`/`protected` ale bazei).

---

#### `POO-03`: Calificatorul `const` și Tipul Referință (`&`)
- **Surse curs:** `OOP_curs1_2026.pdf` (s10–s11); `OOP_curs2_2026.pdf` (s2, s7); `OOP_curs3_2026.pdf` (s5, s9, s11–s12, s14)
- **Apariții examen:** V1 (Q2, Q3, Q4, Q5, Q7), V2 (Q2, Q3, Q5, Q7)
- **Teorie & Reguli din curs:**
  - **Referința (`T&`):** alias către o variabilă existentă; **trebuie obligatoriu inițializată** la declarare (`int& ref;` → eroare de compilare); nu poate fi `NULL`; nu poate fi reatribuită ulterior să refere altă variabilă (atribuirea `y = z;` copiază doar valoarea în variabila referită, **Curs 2, s7**). Evită copierea locală la transmiterea parametrilor.
  - **Cele 3 utilizări ale lui `const` (Curs 1, s10–s11; Curs 2, s2):**
    1. **Variabile și pointeri `const`:**
       - `const int n = 3;` (obligatoriu inițializată).
       - `int* const cPtr;` — **pointer constant** (adresa fixă, valoarea modificabilă).
       - `const int* ptr2C;` / `int const* ptr2C;` — **pointer la constantă** (valoarea nemodificabilă, adresa modificabilă).
    2. **Parametri referință constantă (`const T&`):** evită copierea costisitoare, protejează împotriva modificării accidentale și **permite legarea de obiecte temporare (`prvalue`)** (ex: `oe = OraExacta(0, 0, 58);` dă eroare dacă `operator=` primește `OraExacta&` non-const! — **Curs 3, s9**).
    3. **Funcții membre `const` (`tip metoda() const;`):** garantează că metoda nu modifică atributele obiectului (`this` devine pointer la obiect `const`). Pe un obiect `const` (sau referință `const T&`) se pot apela **doar** metode `const` (**Curs 2, s2**).
- **Sintaxă relevantă pentru examen:**
  ```cpp
  // Copy ctor, operator=, operator== (membru vs friend), operator<<, catch
  Cardio(const Cardio& other);
  Cardio& operator=(const Cardio& other);
  bool operator==(const Cardio& other) const;                  // V2 Q2 (membru)
  friend bool operator==(const Cardio& a, const Cardio& b);    // V1 Q2 (friend)
  friend ostream& operator<<(ostream& out, const Cardio& c);   // V1 Q5 (const!)
  friend istream& operator>>(istream& in, Vehicul& v);         // V2 Q5 (NON-const!)
  ```
- **Capcane / Distractori:**
  - Declararea `operator==` ca funcție `friend` cu `const` la final (`friend bool operator==(...) const;`) → **eroare de compilare**, funcțiile `friend` nu sunt membre și nu au `this`!
  - Declararea `operator>>` cu `const Vehicul&` → **eroare de compilare**, deoarece extragerea modifică obiectul.
  - Omiterea lui `const` din parametrul `operator=` sau al constructorului de copiere → împiedică lucrul cu obiecte `const` și obiecte temporare (`prvalue`).
  - Overload-ul `int f(int a)` și `int f(int& a)` este **ilegal** (ambiguu la apel), în timp ce `int f(char*)` și `int f(const char*)` este **valid** (**Curs 2, s7**).

---

#### `POO-04`: Pointerul `this` și Operatorul de Rezoluție `::`
- **Surse curs:** `OOP_curs1_2026.pdf` (s7, s9, s13); `OOP_curs3_2026.pdf` (s9–s10); `OOP_curs4_2026.pdf` (s8, s14)
- **Apariții examen:** V1 (Q2, Q3, Q4), V2 (Q2, Q3, Q4)
- **Teorie & Reguli din curs:**
  - **`this`:** pointer implicit disponibil în orice funcție membră nestatică, care conține adresa obiectului asupra căruia a fost apelată metoda. Utilizări principale (**Curs 1, s13**):
    1. Rezolvarea ambiguității când un parametru acoperă (shadowing) un atribut: `this->durata = durata;`.
    2. Claritate vizuală între membri și variabile locale.
    3. Returnarea obiectului curent prin referință (`return *this;`) — obligatoriu în `operator=`, operatori compuși (`+=`), method chaining.
    4. Verificarea autoatribuirii: `if (this != &other)` în `operator=`.
    - **Atenție:** `this` **nu poate fi utilizat** în funcții `static` (**Curs 2, s5**) și în funcții `friend` (**Curs 2, s10**). Este permis în constructori, chiar dacă obiectul este în curs de construcție (**Curs 1, s14**).
  - **Operatorul de rezoluție `::`:** specifică domeniul de vizibilitate (clasă, namespace, global `::x`). Utilizări critice în examen:
    - Definirea metodelor/constructorilor/destructorului în afara clasei: `AntrenamentCardio::AntrenamentCardio(...)`.
    - Apelarea explicită a metodei sau operatorului din clasa de bază (evitând recursivitatea infinită): `Base::operator=(other);`, `Base::afisare();`.
    - Dezambiguizarea atributelor/metodelor în shadowing sau moștenire multiplă: `BaseA::afisare();`.

---

#### `POO-05`: Alocare Dinamică (`new`, `delete`, `new[]`, `delete[]`, `NULL`) și Gestionarea Memoriei
- **Surse curs:** `OOP_curs1_2026.pdf` (s12, s15–s16); `OOP_curs2_2026.pdf` (s4); `OOP_curs4_2026.pdf` (s6, s11–s14)
- **Apariții examen:** V1 (Q1, Q3, Q4, Q5, Q6, Q7), V2 (Q1, Q3, Q4, Q5, Q6, Q7)
- **Teorie & Reguli din curs:**
  - `new` / `new[]`: operatori care alocă memorie pe **heap**, apelează constructorul și returnează un pointer tipat.
  - `delete` / `delete[]`: operatori care apelează destructorul și eliberează memoria din heap.
  - **Regulă de potrivire:** `new` ↔ `delete`; `new[]` ↔ `delete[]`. Lipsa `[]` la `delete` pentru un tablou duce la eliberare incompletă (**memory leak** / undefined behavior — **Curs 1, s12**).
  - **Evitarea dangling pointers:** setarea `ptr = NULL;` (sau `nullptr`) imediat după `delete ptr;` / `delete[] ptr;`.
  - **Pattern-ul oficial al cursului pentru `char*` (Curs 4, s6, s11):**
    ```cpp
    void setString(char*& dest, const char* src) {
        delete[] dest; // sigur in C++ chiar daca dest == NULL
        if (src != NULL) {
            dest = new char[strlen(src) + 1];
            strcpy(dest, src);
        } else {
            dest = NULL;
        }
    }
    void clearString(char*& str) {
        delete[] str;
        str = NULL;
    }
    ```
  - **Stocare colecții polimorfice (Curs 4, s14–s15; Curs 6, s2, s5; Curs 7, s11):**
    - `Base** vec = new Base*[n];` — vector dinamic de pointeri la clasa de bază abstractă.
    - La eliberare: întâi `for (int i = 0; i < n; i++) delete vec[i];` (dacă containerul deține obiectele — compoziție), apoi `delete[] vec; vec = NULL;`.
- **Capcane / Distractori:**
  - Alocarea `new char[strlen(s)]` fără `+ 1` pentru terminatorul `'\0'` → buffer overflow.
  - Apelul `delete[]` pe un pointer neinițializat (gunoi în memorie) în constructor dacă atributul nu a fost inițializat mai întâi cu `NULL` (ex. `: nume(NULL)` sau `char* nume = NULL;`).
  - Omiterea eliberării `delete ptr;` pentru obiecte alocate cu `new` în `main()` (Q3, Q6).

---

### Domeniul B — Relații între Clase & Arhitectură / Proiectare

---

#### `POO-06`: Agregare vs. Compoziție (Relația `HAS-A` / `HAS-MANY`)
- **Surse curs:** `OOP_curs2_2026.pdf` (s12–s13); `OOP_curs4_2026.pdf` (s2–s4, s10–s12); `OOP_curs7_2026.pdf` (s11)
- **Apariții examen:** V1 (Q1), V2 (Q1)
- **Teorie & Reguli din curs:**
  - Ambele reprezintă reutilizarea codului prin includerea unui atribut (sau colecție) de tipul unei clase `A` într-o clasă `B`, **fără a prelua interfața lui `A`** (utilizatorul lui `B` vede doar interfața lui `B`, iar `B` nu are acces la membrii `private` ai lui `A`).
  - **Comparație directă (Curs 2, s13):**

| Criteriu | Agregare (*weak aggregation*) | Compoziție (*strong aggregation*) |
| :--- | :--- | :--- |
| **Semantică** | Containerul **cunoaște / folosește** partea, nu o posedă | Containerul **posedă** partea |
| **Ciclu de viață** | Partea este **independentă**; poate exista fără întreg | Existența părții este **controlată** de întreg |
| **Distrugere** | Distrugerea întregului **NU** distruge părțile | Distrugerea întregului **distruge** automat și părțile |
| **Implementare tipică C++** | Pointeri (`T*`, `T**`) sau referințe (`T&`) primiți din exterior (ex. DI) | Membri prin valoare (`Adresa adr;`) sau pointeri alocați & șterși exclusiv de container |
| **Exemplu curs** | Bibliotecă ↔ Cărți; `ChitaraElectrica` ↔ `Amplificator` | Carte ↔ Pagini; `Persoana` ↔ `Adresa`; `Sistem` ↔ `Device**` |
| **Exemplu V1 / V2** | `Instructor` ↔ `Antrenament*` (atribuite); `Sofer` ↔ `Vehicul*` (închiriat); `FirmaInchirieri` ↔ `Sofer*` | `SalaFitness` ↔ `Antrenament**` (oferta sălii); `FirmaInchirieri` ↔ `Vehicul**` (flota firmei) |

- **Capcane / Distractori:**
  - Distrugerea prin `delete` într-un destructor a unui obiect deținut prin **agregare** (ex. `~Sofer()` să facă `delete vehiculInchiriat;` când mașina aparține flotei firmei → **double free / crash**!).
  - Confundarea agregării cu moștenirea (Curs 4, s10): dacă o clasă doar *folosește* metodele altei clase fără a le modifica/specializa și fără relație „ESTE UN”, relația corectă este **agregare**, nu moștenire.

---

#### `POO-07`: Moștenire (`IS-A`), Tipuri de Derivare (`public`, `protected`, `private`), Moștenire Multiplă & Diamond Problem
- **Surse curs:** `OOP_curs1_2026.pdf` (s8); `OOP_curs4_2026.pdf` (s2–s10); `OOP_curs5_2026.pdf` (s8–s9)
- **Apariții examen:** V1 (Q1c, Q2, Q3), V2 (Q1c, Q2, Q3, Q4)
- **Teorie & Reguli din curs:**
  - **Moștenirea** modelează relații de **generalizare – specializare** (`IS-A`): clasa derivată (subclasa) moștenește atributele și metodele clasei de bază (superclasa), preluând interfața acesteia și extinzând-o cu atribute și metode proprii.
  - **Matricea regimurilor de derivare (Curs 4, s4):**

| Drept de acces în clasa de bază | Derivare `public` *(cea mai uzuală)* | Derivare `protected` | Derivare `private` *(implicit la `class`; aproape ca agregarea)* |
| :--- | :--- | :--- | :--- |
| `private` | Inaccesibil | Inaccesibil | Inaccesibil |
| `protected` | `protected` | `protected` | `private` |
| `public` | `public` | `protected` | `private` |

  - **Regulă esențială de conversie (Curs 4, s9):** Conversia automată (upcasting / substituibilitate LSP: `Base* p = &derived;`) funcționează din exterior **DOAR la moștenirea `public`**! La derivarea `private`/`protected` este interzisă din cod extern.
  - **Moștenirea multiplă (Curs 4, s2, s7; Curs 7, s11):** O clasă derivată poate moșteni simultan o clasă de bază abstractă și una sau mai multe interfețe:
    ```cpp
    class AntrenamentCardio : public Antrenament, public IEvaluabil { ... };
    ```
  - **Diamond Problem & Moștenirea virtuală (Curs 4, s8; Curs 5, s8–s9):**
    - Dacă `B` și `C` moștenesc ambele din `A`, iar `D` moștenește din `B` și `C`, atunci `D` conține **două copii** ale subobiectului `A` și apelurile către metodele lui `A` devin ambigue.
    - Soluția: derivare virtuală (`class B : virtual public A`, `class C : virtual public A`), iar **cea mai adâncă clasă derivată (`D`)** devine responsabilă de apelarea constructorului bazei virtuale `A(...)` în lista sa de inițializare.
- **Capcane / Distractori:**
  - Uitarea specificatorului `public` în `class Derived : Base` — în C++, moștenirea implicită la `class` este **`private`**, ceea ce rupe polimorfismul din Q6 (`Base* p = new Derived()` devine eroare de compilare!).
  - Crearea accidentală a unui „diamant” în Q1 dacă atât clasa abstractă cât și clasa derivată implementează aceeași interfață fără derivare virtuală (sau redundant).

---

#### `POO-08`: Principii de Proiectare SOLID & Loose Coupling / Dependency Injection
- **Surse curs:** `OOP_curs1_2026.pdf` (s8); `OOP_curs4_2026.pdf` (s4, s9); `OOP_curs6_2026.pdf` (s6–s7, s11–s13); `OOP_curs7_2026.pdf` (s3)
- **Apariții examen:** V1 (Q1, Q6), V2 (Q1, Q6) — *ghidează direct deciziile arhitecturale evaluate la Q1!*
- **Teorie & Reguli din curs:**
  - **S — Single Responsibility Principle (SRP):** o clasă trebuie să aibă o singură responsabilitate / un singur motiv de modificare (ex. separăm `Antrenament` de `Instructor` și de `SalaFitness`; `Vehicul` de `Sofer` și de `FirmaInchirieri`).
  - **O — Open-Closed Principle (OCP):** entitățile software trebuie să fie **deschise spre extindere, dar închise spre modificare**.
    - *Legătură directă cu enunțul ambelor variante:* „*Momentan, sala oferă antrenamente cardio și de forță, dar **intenționează să își diversifice oferta în viitor**.*” (V1) / „*Firma deține vehicule din categoriile B și C, dar **intenționează să-și diversifice oferta în viitor**.*” (V2).
    - **Implicație arhitecturală:** Sistemul trebuie să lucreze cu abstracția (`Antrenament*` / `Vehicul*`), NU cu `if/else` hardcodat pentru Cardio/Forță sau B/C, astfel încât adăugarea unei noi clase derivate (ex. `AntrenamentYoga`, `VehiculCatA`) să nu necesite modificarea codului sistemului existent!
  - **L — Liskov Substitution Principle (LSP):** obiectele unei clase de bază trebuie să poată fi înlocuite cu obiecte ale oricărei clase derivate fără a afecta corectitudinea programului (păstrând invarianții, slăbind cel mult precondițiile și întărind cel mult postcondițiile — **Curs 7, s3**). Testat concret la Q6!
  - **I — Interface Segregation Principle (ISP):** un modul nu trebuie să depindă de metode pe care nu le folosește; sunt preferate interfețe mici, specializate, în locul unei „mega-interfețe”.
  - **D — Dependency Inversion Principle (DIP):** modulele de nivel înalt (politici/reguli, ex. `SalaFitness`, `FirmaInchirieri`) nu trebuie să depindă de detalii de nivel jos (`AntrenamentCardio`, `VehiculCatB`), ci ambele trebuie să depindă de **abstractizări** (interfețe / clase abstracte). **Consecință explicită din Curs 6, s12:** *„nicio clasă nu trebuie derivată dintr-o clasă concretă”*.
  - **Tight vs. Loose Coupling & Dependency Injection (DI) (Curs 6, s6–s7):** cuplarea slabă se obține stocând pointeri sau referințe la interfețe/clase abstracte și injectând dependențele din exterior (prin constructor/metode), decuplând crearea obiectelor de utilizarea lor. (*Notă curs:* DI ≠ DIP; DIP privește direcția dependențelor față de abstractizare și locul unde e definită interfața.)
- **Capcane / Distractori:**
  - Modelarea calificărilor instructorului ca `bool cardio, bool forta` (V1) sau permisului ca `bool catB, bool catC` (V2) **încalcă OCP** atunci când apar categorii noi în viitor! Varianta conformă OCP folosește un cod/șir/enum extensibil sau o colecție de tipuri/categorii (ex. `char** tipuriCalificate` / `char* categoriiPermis`).
  - Derivarea unei clase concrete dintr-o altă clasă concretă (contravine DIP din Curs 6, s12).

---

#### `POO-09`: Diagrame de Clase și Convenții de Modelare ale Cursului
- **Surse curs:** `OOP_curs1_2026.pdf` (s4); `OOP_curs4_2026.pdf` (s2–s3, s11); `OOP_curs6_2026.pdf` (s9); `OOP_curs7_2026.pdf` (s11); `OOP_curs9_2026.pdf` (s2–s21)
- **Apariții examen:** V1 (Q1), V2 (Q1)
- **Structura exactă cerută de Q1 (aliniată la diagrama model din Curs 7, s11):**
  - Fiecare casetă de clasă are 3 compartimente:
    1. **Antet:** Numele clasei + tipul rolului (`<<interface>>`, `<<abstract>>`, concretă) + clasele/interfețele moștenite/implementate și regimul moștenirii (ex. `AntrenamentCardio : public Antrenament`).
    2. **Atribute (Q1a):** nume, tip și nivel de vizibilitate (`private:`, `protected:`, `public:`).
    3. **Metode (Q1b):** nume, nivel de vizibilitate și tip explicit: `virtual ... = 0` (virtuală pură / abstractă), `virtual ...` (virtuală cu implementare), `... override` (suprascrisă) sau ne-virtuală.
  - **Relații etichetate clar pe săgeți (Q1c):**
    - `moștenire` / `derivare` (`public`) — clasă derivată → clasă de bază abstractă.
    - `implementează` (`public`) — clasă → interfață.
    - `compoziție` — container care deține ciclul de viață al componentelor (ex. `Sistem` conține `Antrenament**` / `Vehicul**`).
    - `agregare` — referire fără deținere a ciclului de viață (ex. `Instructor` are referințe la `Antrenament*`, `Sofer` are `Vehicul*`).

---

### Domeniul C — Clase Abstracte, Interfețe & Polimorfism

---

#### `POO-10`: Funcții Virtuale, Early Binding (Static) vs. Late Binding (Dinamic), Tip Static vs. Tip Dinamic
- **Surse curs:** `OOP_curs5_2026.pdf` (s2–s4, s7)
- **Apariții examen:** V1 (Q1b, Q6), V2 (Q1b, Q6)
- **Teorie & Reguli din curs:**
  - **Legare (binding):** conectarea unui apel de funcție cu adresa implementării funcției respective.
  - **Early binding (legare statică):** realizată la **compilare + link-editare**, pe baza **tipului static** (tipul cu care a fost declarată variabila/pointerul). Are loc în C++ implicit pentru toate funcțiile ne-virtuale și chiar pentru funcțiile virtuale atunci când **NU** sunt apelate prin pointer sau referință!
  - **Late binding (legare dinamică):** realizată la **runtime**, pe baza **tipului dinamic** (tipul real al obiectului din memorie la momentul execuției).
  - **Condiții CUMULATIVE obligatorii pentru late binding în C++:**
    1. Funcția este declarată **`virtual`** în clasa de bază (rămâne virtuală automat în toată ierarhia de sub ea).
    2. Apelul se face printr-un **pointer** (`ptr->metoda()`) sau o **referință** (`ref.metoda()`) de tipul clasei de bază.
    *(Notă curs: în Java late binding este implicit; în C++ trebuie cerut explicit cu `virtual`.)*
  - **Tip static vs. Tip dinamic (Curs 5, s3):**
    ```cpp
    Vehicul* p = new VehiculCatB(...);
    // Tip static al lui p:  Vehicul*     (fix, cunoscut la compilare)
    // Tip dinamic al *p:    VehiculCatB  (se poate schimba la runtime prin reasignare)
    ```
  - **Restricții critice (Curs 5, s7):**
    - **Funcțiile `static` NU pot fi `virtual`** (nu primesc `this`, deci nu au acces la `VPTR`).
    - **Constructorii NU pot fi `virtual`** (paradox *catch-22*: pentru a apela o funcție virtuală e nevoie de `VPTR`, dar `VPTR` este inițializat chiar de constructor).
    - Apelul unei funcții virtuale în interiorul unui constructor execută versiunea locală a clasei aflate în construcție (legare statică), nu versiunea dintr-o derivată încă neconstruită.

---

#### `POO-11`: Mecanismul Intern VTABLE și VPTR
- **Surse curs:** `OOP_curs5_2026.pdf` (s5–s7); `OOP_curs6_2026.pdf` (s4)
- **Apariții examen:** V1 (Q6), V2 (Q6) — *explică mecanismul de execuție al apelului polimorfic!*
- **Teorie & Reguli din curs:**
  - **VTABLE (Virtual Table):** tabel generat de compilator **pentru fiecare clasă** dintr-o ierarhie care are cel puțin o funcție `virtual`; reține adresele implementărilor funcțiilor virtuale corespunzătoare clasei respective. Toate instanțele aceleiași clase împart același `VTABLE`.
  - **VPTR (`*__vptr`):** pointer ascuns adăugat ca membru al **fiecărui obiect** al unei clase polimorfice (moștenit în subobiectul clasei de bază).
  - **Cum funcționează Q6 pas cu pas (Curs 5, s5):**
    1. La instanțierea unui obiect `Derived` (la apelul constructorului), `__vptr` moștenit în zona de bază este setat să pointeze către `VTABLE Derived`.
    2. Pointerul `Base* ptr = &d;` (sau `new Derived(...)`) vede zona subobiectului `Base`, unde se află `__vptr`.
    3. La apelul `ptr->metodaSuprascrisa()`, la runtime se urmărește `ptr->__vptr` → `VTABLE Derived` → adresa `Derived::metodaSuprascrisa()`.
- **Capcane / Distractori:**
  - `sizeof(obj)` crește cu dimensiunea unui pointer (`VPTR`) imediat ce clasa are măcar o funcție `virtual`.
  - Crearea unui vector polimorfic `Base** v` permite fiecărui element `v[i]` să apeleze prin `v[i]->metoda()` implementarea specifică tipului său dinamic fără vectori auxiliari de tip (`bool *t`) și fără cast-uri manuale (Curs 5, s6).

---

#### `POO-12`: Suprascriere (`override`) vs. Redefinire (Name Hiding) vs. Supraîncărcare (`overload`) & `final`
- **Surse curs:** `OOP_curs1_2026.pdf` (s6, s8); `OOP_curs4_2026.pdf` (s8); `OOP_curs5_2026.pdf` (s2, s4, s10–s11)
- **Apariții examen:** V1 (Q1b, Q2, Q6), V2 (Q1b, Q2, Q6)
- **Clasificarea oficială a cursului (Curs 5, s4):**
  - Fie condițiile:
    - `(1)` funcții cu același nume, **semnături diferite** (număr, ordine sau tip al parametrilor — nu doar tip returnat!);
    - `(2)` funcții cu același nume, **aceeași semnătură și același tip returnat** în baza și derivată;
    - `(3)` implementări diferite;
    - `(4)` funcții declarate **`virtual`** într-o ierarhie.

| Mecanism | Condiții | Moment rezolvare | Polimorfism | Efect / Observații |
| :--- | :---: | :--- | :--- | :--- |
| **Supraîncărcare (`overload`)** | `1 + 3` *(în același scope)* | La compilare | Static (ad-hoc) | Ex: mai mulți constructori sau `operator-()` unar vs binar. Tipul returnat singur NU diferențiază semnătura! |
| **Redefinire (`name hiding`)** | `2 + 3` *(fără `virtual`)* | La compilare (early binding) | Nu e polimorfism dinamic | Metoda derivată **ascunde toate** supradefinirile cu același nume din bază (ex. `t.afiseazaInfo('d')` → eroare, Curs 4, s8!). |
| **Suprascriere (`override`)** | `2 + 3 + 4` *(cu `virtual`)* | La runtime (late binding) | Dinamic | Apelată polimorfic prin pointer/referință la bază. |

  - **Specificatorul `override` (Curs 5, s11):** opțional sintactic, dar **puternic recomandat**; determină compilatorul să verifice că metoda chiar suprascrie o metodă `virtual` cu semnătură identică din bază (altfel generează eroare de compilare, prevenind name hiding accidental!).
  - **Specificatorul `final` (Curs 5, s10):**
    - Pe metodă virtuală (`void f() final`): interzice suprascrierea ulterioară în subclase.
    - Pe clasă (`class I final : public F`): interzice derivarea ulterioară a acelei clase.
- **Capcane / Distractori:**
  - Uitarea lui `const` pe o metodă suprascrisă (`void afisare() override` când baza avea `virtual void afisare() const = 0;`) → semnătură diferită! Fără `override`, devine *name hiding* (și clasa rămâne abstractă!); cu `override`, compilatorul semnalează eroarea imediat.
  - Confundarea **shadowing-ului de atribute** (declari în derivată un atribut cu același nume ca în bază — Curs 4, s8) cu suprascrierea: ambele atribute există separat în memorie (`Base::id` și `id`).

---

#### `POO-13`: Clase Abstracte și Funcții Virtuale Pure (`= 0`)
- **Surse curs:** `OOP_curs6_2026.pdf` (s2, s5, s8–s9); `OOP_curs7_2026.pdf` (s11)
- **Apariții examen:** V1 (Q1, Q2, Q6), V2 (Q1, Q2, Q4, Q6)
- **Teorie & Reguli din curs:**
  - **Funcție virtuală pură (abstractă):** metodă declarată fără implementare, cu sintaxa:
    ```cpp
    virtual tip_returnat nume_metoda(lista_parametri) [const] = 0;
    ```
  - **Clasă abstractă:** o clasă care conține **cel puțin o funcție virtuală pură**. Poate avea în continuare: atribute (`protected`/`private`), constructori (apelați de derivate!), metode concrete (ne-abstracte, ex. `afisare()` care apelează intern metodele virtuale pure `arie()` și `perimetru()` — Curs 6, s2) și destructor virtual.
  - **Reguli de instanțiere și derivare:**
    - **NU poate fi instanțiată direct:** `Antrenament a;` sau `new Antrenament();` → **eroare de compilare**.
    - **SE POT declara pointeri și referințe** de tipul clasei abstracte: `Antrenament* p;`, `Antrenament** v = new Antrenament*[n];`, `Antrenament& ref = objDerivat;`.
    - O clasă derivată care **nu implementează toate** metodele virtuale pure moștenite rămâne ea însăși **clasă derivată abstractă** (nu poate fi instanțiată).
    - O clasă derivată care implementează **toate** metodele virtuale pure moștenite devine **clasă concretă** (poate fi instanțiată — cerută explicit la Q2!).
  - **Derivarea unei clase abstracte dintr-o clasă concretă (Curs 6, s5):** posibilă tehnic în C++ (prin `void g() override = 0;`), dar **nerecomandată** (contravine SOLID / DIP).

---

#### `POO-14`: Interfețe în C++ și Comparația Clasă Abstractă vs. Interfață
- **Surse curs:** `OOP_curs6_2026.pdf` (s3–s4, s6–s11); `OOP_curs7_2026.pdf` (s11)
- **Apariții examen:** V1 (Q1), V2 (Q1)
- **Teorie & Reguli din curs:**
  - C++ nu are cuvântul-cheie `interface` (ca Java/C#). O **interfață** se modelează printr-o clasă:
    1. **Fără atribute** (fără stare);
    2. Cu **toate metodele publice și virtuale pure (`= 0`)**;
    3. Cu **destructor virtual** (`virtual ~INume() = default;` sau `virtual ~INume() = 0;` + `INume::~INume() {}`).
  - Reprezintă un **contract** (colecție de mesaje la care un obiect se obligă să răspundă). Convenție de denumire în curs: prefix `I` (`IEngine`, `IPlayable`, `IConnectable`, `ISwitchable`).
  - **Comparație oficială Clasă Abstractă vs. Interfață (Curs 6, s8):**

| Criteriu | Clasă Abstractă | Interfață |
| :--- | :--- | :--- |
| **Ce exprimă** | Identitatea / tipul clasei (orientare către obiect) | Comportamentul / abilitățile (orientare către funcționalitate) |
| **Relație conceptuală** | **`ESTE UN`** (generalizare de categorie) | **`SE COMPORTĂ CA`** (contract, ascunderea tipului) |
| **Structură C++** | Are atribute + metode concrete + min. 1 metodă `= 0` | Fără atribute + **toate** metodele `= 0` (+ dtor virtual) |
| **Aplicabilitate** | Clase asemănătoare (**omogenitate**), ierarhie comună | Clase care pot fi diferite (**heterogenitate**), interacțiune |
| **Adăugare metodă nouă** | Ușoară (se poate adăuga cu implementare, se moștenește) | Costisitoare (obligă modificarea tuturor claselor ce o implementează) |
| **Denumire uzuală** | Substantive de categorie (`Antrenament`, `Vehicul`, `Device`) | Adjective sau substantive cu `I` (`IRezervabil`, `IEvaluabil`, `IInchiriabil`) |

---

#### `POO-15`: Subtyping, Upcasting, Object Slicing și Apel Polimorfic prin Pointer la Baza Abstractă
- **Surse curs:** `OOP_curs4_2026.pdf` (s4, s9, s14–s15); `OOP_curs5_2026.pdf` (s3–s7); `OOP_curs6_2026.pdf` (s2–s5)
- **Apariții examen:** V1 (Q1, Q6, Q7), V2 (Q1, Q6, Q7)
- **Teorie & Reguli din curs:**
  - **Subtyping (substituibilitate):** un obiect al clasei derivate poate fi folosit oriunde se așteaptă un obiect al clasei de bază (la moștenire `public`).
  - **Object slicing (prin valoare):** `obj_baza = obj_derivat;` trunchiază obiectul derivat la subobiectul de bază — atributele suplimentare ale derivatei se pierd și dispare polimorfismul dinamic! (Oricum imposibil când baza e abstractă.)
  - **Upcasting (prin pointeri/referințe):** `Base* p = new Derived(...);` sau `Base* p = &objDerivat;` — **conversie implicită** (nu necesită cast), **NU produce object slicing**, păstrează întregul obiect derivat în memorie și activează polimorfismul dinamic prin `VPTR`.
  - **Limitarea interfeței la tipul static (Curs 5, s7; Curs 6, s5):** prin `Base* p`, compilatorul permite apelarea **doar a metodelor declarate în `Base`** (ex. `v[1]->volum()` pe `FigGeom*` este eroare de compilare chiar dacă obiectul dinamic e `Cilindru`!).
- **Pattern exact pentru Q6 (`main()`):**
  ```cpp
  // Varianta 1 (heap) — recomandata cu delete si NULL
  Antrenament* ptr = new AntrenamentCardio("HIIT", 45, 160);
  ptr->afiseazaDetalii(); // apeleaza AntrenamentCardio::afiseazaDetalii() prin late binding
  delete ptr;             // apeleaza ~AntrenamentCardio(), apoi ~Antrenament() (virtual!)
  ptr = NULL;

  // Varianta 2 (stack) — la fel de corecta pentru apel polimorfic
  VehiculCatB masina("Dacia", "B-101-XYZ", 5);
  Vehicul* ptrV = &masina;
  ptrV->afiseazaDetalii(); // late binding -> VehiculCatB::afiseazaDetalii()
  ```
- **Capcane / Distractori:**
  - Încercarea de a instanția `Base b;` înainte de a lua adresa `&b` (eroare: baza e abstractă!).
  - Apelarea prin `ptr->metodaSpecificaDerivatei()` care NU este declarată `virtual` în clasa de bază abstractă → eroare de compilare! Cerința Q6 specifică clar o **metodă suprascrisă** (deci declarată `virtual` în bază și suprascrisă cu `override` în derivată).
  - Uitarea lui `delete ptr;` la alocarea cu `new` (memory leak).

---

### Domeniul D — Ciclul de Viață al Obiectelor: Constructori, Destructori & Rule of 0/3/5

---

#### `POO-16`: Declararea Completă a unei Clase Derivate Concrete, `= default`/`= delete` & Rule of 0 / 3 / 5
- **Surse curs:** `OOP_curs1_2026.pdf` (s7, s14–s16); `OOP_curs2_2026.pdf` (s3); `OOP_curs3_2026.pdf` (s14); `OOP_curs4_2026.pdf` (s6–s7, s11–s14)
- **Apariții examen:** V1 (Q2), V2 (Q2)
- **Teorie & Reguli din curs:**
  - **Ce NU se moștenește automat din clasa de bază (Curs 4, s7):**
    - Constructorii *(în C++11 pot fi moșteniți doar explicit cu `using Base::Base;`, dar nu inițializează atributele noi)*;
    - Destructorul;
    - Operatorul de atribuire `operator=`;
    - Funcțiile `friend`.
  - **Regulile de gestionare a resurselor (Curs 3, s14):**
    - **Rule of 0:** dacă o clasă nu gestionează direct resurse (nu are atribute pointer / memorie dinamică), nu trebuie implementați explicit: copy ctor, `operator=`, destructor (versiunile generate de compilator funcționează corect).
    - **Rule of 3:** dacă o clasă are atribute alocate dinamic (ex. `char*`, `T*`), **TREBUIE** implementați explicit **toți trei**:
      1. Constructorul de copiere: `Derived(const Derived&);`
      2. Operatorul de atribuire: `Derived& operator=(const Derived&);`
      3. Destructorul: `~Derived();`
    - **Rule of 5:** Rule of 3 + constructor de mutare + operator de atribuire prin mutare (menționată în Curs 3, s14).
  - **Specificatorii `= default` și `= delete` (Curs 2, s3):**
    - `= default`: cere compilatorului să genereze implementarea implicită (util când definim un constructor cu parametri și vrem totuși constructorul fără parametri: `Derived() = default;`).
    - `= delete`: interzice utilizarea unei funcții (ex. dezactivarea copierii `Derived(const Derived&) = delete;` sau prevenirea conversiilor implicite).
  - **Checklist complet pentru Q2 („declararea completă a unei clase derivate concrete”):**
    1. Linia de derivare cu tipul moștenirii: `class Derived : public AbstractBase` *(+ eventual `, public IInterface`)*.
    2. Secțiune `private:` (sau `protected:`) cu cel puțin un atribut nou față de bază.
    3. Secțiune `public:` cu:
       - Constructori: default (`Derived();` sau `Derived() = default;`), cu parametri (`Derived(...);`), de copiere (`Derived(const Derived&);`).
       - Destructor: `~Derived() override;` (sau `~Derived();`).
       - Operator de atribuire: `Derived& operator=(const Derived&);`.
       - Operator de verificare a identității (`operator==`):
         - **V1:** `friend bool operator==(const Derived&, const Derived&);`
         - **V2:** `bool operator==(const Derived&) const;`
       - Metodele virtuale pure moștenite, marcate `override`.
       - Cel puțin o metodă nouă proprie clasei derivate (conform constrângerii din Q1!).
       - *(Opțional, aliniat cu Q5)* `friend ostream& operator<<(ostream&, const Derived&);` (V1) sau `friend istream& operator>>(istream&, Derived&);` (V2).
       - Punct și virgulă `};` la finalul declarării clasei!

---

#### `POO-17`: Constructori (Default, cu Parametri), Liste de Inițializare și Construirea Ierarhiilor
- **Surse curs:** `OOP_curs1_2026.pdf` (s14); `OOP_curs2_2026.pdf` (s3, s8); `OOP_curs4_2026.pdf` (s5–s7, s12–s13)
- **Apariții examen:** V1 (Q2, Q3), V2 (Q2, Q3)
- **Teorie & Reguli din curs:**
  - **Constructorul:** funcție membră cu același nume ca clasa, **fără tip returnat (nici măcar `void`)**, inițializează atributele, alocă resurse și efectuează validări.
  - Dacă o clasă definește cel puțin un constructor cu parametri, compilatorul **NU mai generează automat constructorul default** (fără parametri) — trebuie scris manual sau cu `= default` (**Curs 1, s14**; **Curs 2, s3**).
  - **Lista de inițializare (`:`):** alocarea și inițializarea se fac într-un singur pas (nu default-construct + atribuire). Este **obligatorie** pentru:
    1. Apelarea constructorului cu parametri al clasei de bază directe (`: Base(p1, p2)`).
    2. Atribute `const` (non-statice) și atribute referință (`T&`).
    3. Membri obiect (compoziție) care nu au constructor default (ex. `Persoana(...) : adr(s, nr)` — **Curs 4, s12**).
  - **Reguli în ierarhii de moștenire (Curs 4, s5):**
    - Constructorul clasei de bază se execută **întotdeauna ÎNAINTEA** corpului constructorului clasei derivate.
    - Dacă nu apelezi explicit `: Base(...)`, compilatorul apelează automat `Base()` (dacă baza nu are constructor default → **eroare de compilare**!).
    - Într-o ierarhie pe mai multe niveluri (moștenire obișnuită), fiecare clasă construiește doar **clasa de bază imediat superioară**, nu toți strămoșii (excepție: moștenirea virtuală).
    - **Atenție la `char*`:** atributele pointer se inițializează cu `NULL` în lista de inițializare și se alocă dinamic în corp (folosind `new char[strlen(...) + 1]` sau `setString(...)`).
  - **Instanțiere în `main()` (cerută explicit în Q3):**
    ```cpp
    // Pe stack:
    AntrenamentCardio c1("Spinning", 50, 165, "Bicicleta");
    // Sau pe heap:
    AntrenamentCardio* c2 = new AntrenamentCardio("Alergare", 30, 150, "Banda");
    delete c2;
    c2 = NULL;
    ```
- **Capcane / Distractori:**
  - Apelarea `Base(x);` în **corpul** constructorului clasei derivate în loc de lista de inițializare → creează un obiect temporar `Base` care se distruge imediat și încearcă să apeleze `Base()` implicit pentru subobiectul real (**Curs 4, s5**)!
  - Scrierea unui tip de return (ex. `void Derived::Derived(...)`) → eroare de compilare.

---

#### `POO-18`: Constructorul de Copiere (Deep Copy vs. Shallow Copy)
- **Surse curs:** `OOP_curs1_2026.pdf` (s15–s16); `OOP_curs3_2026.pdf` (s10); `OOP_curs4_2026.pdf` (s6–s7, s12–s13)
- **Apariții examen:** V1 (Q2, **Q4**), V2 (Q2)
- **Teorie & Reguli din curs:**
  - **Semnătură:** `Clasa(const Clasa& other);` — parametrul trebuie transmis **obligatoriu prin referință** (altfel apelul prin valoare ar declanșa recursiv infinit constructorul de copiere!).
  - **Când se apelează automat:**
    1. Inițializarea unui obiect nou dintr-unul existent: `T c3(c1);` sau `T c4 = c1;` (atenție: `=` în declarație apelează copy ctor, NU `operator=`! — **Curs 3, s10**).
    2. Transmiterea unui obiect prin valoare ca parametru al unei funcții (**Curs 1, s16**).
    3. Returnarea unui obiect prin valoare dintr-o funcție *(dacă nu intervine copy elision C++17 — **Curs 3, s10**)*.
  - **Shallow Copy vs. Deep Copy:**
    - Constructorul de copiere generat implicit copiază bit-cu-bit (membru cu membru). Dacă clasa conține pointeri (`char*`, `T*`), se copiază doar **adresa** (shallow copy → două obiecte partajează aceeași zonă heap → corupere de date și double-free la distrugere!).
    - Implementarea explicită face **deep copy**: alocă memorie nouă pe heap și copiază conținutul (verificând `!= NULL`).
  - **În clase derivate (Curs 4, s7, s13):** dacă scrii explicit constructorul de copiere în derivată, **trebuie** să apelezi explicit `: Base(other)` în lista de inițializare (altfel s-ar apela constructorul default al bazei și atributele moștenite nu s-ar copia!).

---

#### `POO-19`: Constructori care Deleagă (Delegating Constructors) — *Specific Test v1 Q4!*
- **Surse curs:** `OOP_curs2_2026.pdf` (s8)
- **Apariții examen:** **V1 (Q4)**
- **Teorie & Reguli din curs:**
  - Introdus în C++11: un constructor al unei clase poate redirecționa crearea obiectului către un **alt constructor al aceleiași clase**, prin lista de inițializare (`:`):
    ```cpp
    Mediu::Mediu(float temp) : Mediu(temp, 0) { } // delega catre ctor principal
    ```
  - **Aplicația exactă din Test v1 Q4** (constructor de copiere implementat ca constructor care deleagă, pentru o altă clasă decât cea de la Q2–Q3, de ex. `Instructor` sau cealaltă derivată `AntrenamentForta`):
    ```cpp
    // Clasa Instructor cu ctor principal: Instructor(const char* nume, const char* calificare, int aniExp)
    Instructor::Instructor(const Instructor& other)
        : Instructor(other.nume, other.calificare, other.aniExp) {
        // Optional: copiere suplimentara daca exista stare neacoperita de ctor-ul tinta
    }
    ```
  - **Avantaj:** elimină duplicarea codului de validare și alocare dinamică (deep copy-ul se realizează automat în constructorul cu parametri țintă!).
- **Reguli & Capcane CRITICE (pentru barem / quiz distractors):**
  1. **Constrângere strictă C++:** Dacă un constructor deleagă către un alt constructor al aceleiași clase (`: Clasa(...)`), **lista sa de inițializare NU poate conține niciun alt membru și niciun constructor de clasă de bază** (`: Base(...), Clasa(...)` sau `: Clasa(...), x(other.x)` → **eroare de compilare**!). Orice operație suplimentară după delegare se scrie în corpul `{ ... }` al constructorului care deleagă (**Curs 2, s8**).
  2. **Capcana apelului în corp (Curs 2, s8):** Scrierea `Instructor(other.nume, ...);` în *corpul* `{ ... }` al constructorului de copiere **NU este delegare** — creează un obiect temporar anonim care se distruge imediat, lăsând obiectul curent `*this` neinițializat!
  3. **Evitarea ciclului de delegare:** Constructorul A nu poate delega la B dacă B deleagă înapoi la A (recursivitate infinită / eroare de compilare).

---

#### `POO-20`: Destructori, Destructori Virtuali, Destructori Virtuali Puri și Ordinea Distrugerii — *Specific Test v2 Q4!*
- **Surse curs:** `OOP_curs1_2026.pdf` (s16); `OOP_curs4_2026.pdf` (s6–s7, s13–s14); `OOP_curs5_2026.pdf` (s7); `OOP_curs6_2026.pdf` (s3–s4)
- **Apariții examen:** V1 (Q1, Q2, Q6), V2 (Q1, Q2, **Q4**, Q6)
- **Teorie & Reguli din curs:**
  - **Destructorul:** funcție membră `public`, fără tip returnat, fără parametri, același nume cu clasa precedat de `~`, **unul singur per clasă** (nu poate fi supraîncărcat). Se apelează automat la sfârșitul duratei de viață a obiectului (ieșirea din scope pentru stack, `delete` pentru heap, stack unwinding la excepții) — principiu **RAII** (*Resource Acquisition Is Initialization*).
  - **Ordinea distrugerii în ierarhii (Curs 4, s7, s14):**
    - Exact **invers** ordinii de construcție: (1) corpul `~Derived()`, (2) destructorii atributelor proprii ale lui `Derived` în ordine inversă declarării, (3) `~Base()` automat.
    - **NU se face apel explicit la `~Base()`** din `~Derived()`! Clasa derivată eliberează **DOAR** resursele alocate de ea însăși.
  - **Destructori virtuali (Curs 5, s7):**
    - Orice clasă de bază folosită polimorfic (mai ales o **clasă abstractă** sau o **interfață**) **TREBUIE** să aibă destructorul declarat `virtual` (`virtual ~Vehicul()`).
    - **De ce:** La `delete ptrBaza;` (unde `ptrBaza` are tip static `Base*` și tip dinamic `Derived*`), fără `virtual`, compilatorul face legare statică și apelează **doar `~Base()`**, omitând `~Derived()` → **memory leak sau undefined behavior**!
  - **Destructori virtuali puri (Curs 6, s3–s4):**
    - O interfață sau clasă abstractă poate avea `virtual ~Interface() = 0;`, dar **TREBUIE obligatoriu să furnizeze o definiție în afara clasei**:
      ```cpp
      Interface::~Interface() { } // obligatoriu, altfel eroare la link-editare!
      ```
      deoarece destructorul clasei derivate apelează automat destructorul clasei de bază la distrugere.
- **Implementare exactă pentru Test v2 Q4 (destructorul unei clase derivate din clasa abstractă):**
  ```cpp
  VehiculCatB::~VehiculCatB() {
      // Eliberam DOAR resursele dinamice proprii clasei derivate
      delete[] tipCaroserie;
      tipCaroserie = NULL;
      // ~Vehicul() va fi apelat AUTOMAT de compilator imediat dupa ~VehiculCatB()
  }
  ```

---

### Domeniul E — Funcții `friend` & Supradefinirea Operatorilor

---

#### `POO-21`: Funcții și Clase `friend` (Relații de Încredere)
- **Surse curs:** `OOP_curs2_2026.pdf` (s9–s12); `OOP_curs3_2026.pdf` (s4–s5, s8, s12, s14); `OOP_curs4_2026.pdf` (s7)
- **Apariții examen:** V1 (Q2, Q5), V2 (Q5)
- **Teorie & Reguli din curs:**
  - `friend` modelează o relație de încredere prin care o funcție externă, o metodă publică a altei clase sau o întreagă clasă primește acces direct la membrii **`private`**, **`protected`** și `public` ai clasei care acordă prietenia.
  - **Proprietăți și restricții obligatorii (Curs 2, s10; Curs 4, s7):**
    1. O funcție `friend` **NU este membră** a clasei (nu se definește cu `Clasa::` în exterior, nu se apelează cu `.` pe un obiect, **nu are pointer `this`**, nu poate fi `const` la final).
    2. Poziția declarării `friend` în clasă (`private:` / `protected:` / `public:`) nu îi afectează vizibilitatea, dar uzual se scrie clar în blocul clasei.
    3. **NU se moștenește** în clasele derivate (`friend` al lui `Base` nu are acces la membrii `private`/`protected` noi ai lui `Derived`).
    4. **NU este tranzitivă:** `A friend B` și `B friend C` $\not\Rightarrow$ `A friend C`.
    5. **NU este reciprocă (simetrică):** `A friend B` $\not\Rightarrow$ `B friend A`.
    6. Dacă o funcție este prietenă cu mai multe clase, trebuie declarată `friend` în toate.
    7. Conform autorului C++ (Stroustrup), nu contravine încapsulării, dar în practică se recomandă folosirea cu parcimonie (creează dependențe strânse între clase).

---

#### `POO-22`: Reguli Generale de Supradefinire a Operatorilor & Categorii de Valori (`lvalue` / `prvalue` / `xvalue`)
- **Surse curs:** `OOP_curs3_2026.pdf` (s2–s6, s9, s14)
- **Apariții examen:** V1 (Q2, Q5), V2 (Q2, Q5)
- **Teorie & Reguli din curs:**
  - Operatorii supradefiniți sunt funcții cu numele `operator@` (syntactic sugar pentru operații naturale pe tipuri definite de utilizator).
  - **Ce NU se poate modifica prin supradefinire (Curs 3, s2–s3):**
    - Nu se pot crea operatori noi;
    - Nu se modifică **precedența**, **asociativitatea** sau **numărul de operanzi (aritatea)**;
    - Cel puțin un operand trebuie să fie de tip clasă (sau operatorul să fie funcție membră).
  - **Operatori care NU pot fi supradefiniți (Curs 3, s3):** `::` (rezoluție), `.` (acces membru), `.*` (pointer-la-membru), `?:` (condițional ternar), `sizeof`.
  - **Membră vs. `friend` (Curs 3, s4, s14):**
    - **Obligatoriu funcții membre:** `=` (atribuire), `[]` (indexare), `()` (apel funcție), `->` (acces prin pointer). Motiv: operandul stâng trebuie să fie obligatoriu de tipul clasei (fără conversii implicite pe el).
    - **Obligatoriu funcții `friend`:** `<<` (inserție) și `>>` (extragere). Motiv: operandul din stânga este `ostream` / `istream`, nu clasa noastră!
    - **Recomandat membre:** operatori unari, operatori de atribuire compuși (`+=`, `-=`).
    - **Recomandat `friend`:** ceilalți operatori binari simetrici (`+`, `-`, `==`, `<` etc.) — permit conversii implicite pe ambii operanzi.
  - **Numărul de parametri:**
    - Ca **funcție membră**: operandul din stânga este `*this` (implicit) → operator binar are **1 parametru**, operator unar are **0 parametri**.
    - Ca **funcție `friend`**: nu există `this` → operator binar are **2 parametri**, operator unar are **1 parametru**.
  - **Categorii de valori (Curs 3, s6, s9):**
    - **`lvalue`:** are identitate și adresă în memorie (`int x;`); i se poate atribui o valoare.
    - **`prvalue`:** valoare temporară fără adresă accesibilă (`x + 1`, `OraExacta(0, 0, 58)`). **Nu se poate lega la o referință non-const (`T&`)**, doar la `const T&`!
    - **`xvalue`:** are identitate, dar urmează să expire (folosită în semantica de mutare).

---

#### `POO-23`: Operatorul de Atribuire (`operator=`) în Clase Simple și Derivate
- **Surse curs:** `OOP_curs3_2026.pdf` (s9–s10, s14); `OOP_curs4_2026.pdf` (s6–s7, s9, s12–s14)
- **Apariții examen:** V1 (Q2), V2 (Q2)
- **Teorie & Reguli din curs:**
  - **Obligatoriu funcție membră** (nu poate fi `friend`). Nu se moștenește automat în clasele derivate (**Curs 4, s7**).
  - **Semnătură canonică:**
    ```cpp
    Derived& operator=(const Derived& other);
    ```
  - **De ce fiecare piesă a semnăturii este critică (Curs 3, s9–s10):**
    - Returnează **`Derived&` (referință neconstantă)** prin `return *this;` → permite înlănțuirea atribuirilor (`a = b = c;`), evită invocarea inutilă a constructorului de copiere și permite expresii ca `++(a = b);`.
    - Parametrul **`const Derived&`** → nu modifică sursa, evită copierea și acceptă obiecte temporare (`prvalue`, ex. `a = Derived(...);`).
  - **Algoritmul corect în 4 pași pentru o clasă derivată cu memorie dinamică (Curs 3, s10; Curs 4, s14):**
    1. **Verificarea autoatribuirii:** `if (this != &other)` — previne distrugerea propriilor date înainte de copiere în cazul `a = a;`!
    2. **Copierea părții moștenite din clasa de bază:** apel explicit `Base::operator=(other);` (sau `(Base&)(*this) = other;` — **Curs 4, s14**). Dacă nu apelezi explicit, atributele din bază **nu se copiază**!
    3. **Eliberarea memoriei vechi & copierea profundă (deep copy)** a atributelor proprii (ex. `delete[] camp;` apoi alocare nouă dacă `other.camp != NULL`, sau `setString(camp, other.camp)`).
    4. **Returnarea referinței la obiectul curent:** `return *this;`.
  - **Diferența `operator=` vs. Constructor de copiere (Curs 3, s10):**
    - Constructorul de copiere **creează un obiect nou** din unul existent (`T b = a;`, `T b(a);`).
    - `operator=` **modifică un obiect deja existent** (`b = a;`), deci trebuie să elibereze resursele deținute anterior!

---

#### `POO-24`: Operatorul de Verificare a Identității / Egalității (`operator==`) — Membră vs. `friend`
- **Surse curs:** `OOP_curs3_2026.pdf` (s8, s11)
- **Apariții examen:** **V1 (Q2 — ca funcție `friend`)**, **V2 (Q2 — ca funcție membră)**
- **Teorie & Reguli din curs:**
  - Returnează **`bool`** (`true` dacă obiectele sunt egale/identice din punct de vedere al stării, `false` altfel).
  - **NU modifică operanzii** (parametrii sunt `const T&`, iar în varianta funcție membră metoda este marcată **`const`** la final).
  - **Cele 2 forme exacte cerute în cele 2 variante (comparație directă cu Curs 3, s8):**

| Varianta de Test | Forma cerută | Declarare în clasă | Implementare (cu atribute proprii + moștenite) |
| :--- | :--- | :--- | :--- |
| **Test v1 (Q2)** | **Funcție `friend`** *(2 parametri, fără `const` la final)* | `friend bool operator==(const AntrenamentCardio& a, const AntrenamentCardio& b);` | Compară atributele din `Antrenament` (bază) și pe cele din `AntrenamentCardio` pentru `a` și `b` (ex. `a.durata == b.durata && ...`) |
| **Test v2 (Q2)** | **Funcție membră** *(1 parametru, cu `const` la final)* | `bool operator==(const VehiculCatB& other) const;` | Compară atributele din `this` (bază + derivată) cu `other` (ex. `this->nrLocuri == other.nrLocuri && ...`) |

  - **Atenție la compararea atributelor `char*`:** NU se compară pointerii (`a.nume == b.nume` compară adrese!), ci conținutul șirurilor cu `strcmp`, tratând sigur cazul `NULL`:
    ```cpp
    bool equalStrings(const char* s1, const char* s2) {
        if (s1 == NULL && s2 == NULL) return true;
        if (s1 == NULL || s2 == NULL) return false;
        return strcmp(s1, s2) == 0;
    }
    ```
  - **Bonus `operator!=` (Curs 3, s8, s11):** dacă se implementează, se delegă la `operator==`: `return !(*this == other);` (membru) sau `return !(a == b);` (`friend`).
- **Capcane / Distractori:**
  - Scrierea a **1 parametru** la `friend bool operator==(...)` (greșit! `friend` e funcție nemembră → operatorul binar necesită **2 parametri**!).
  - Scrierea a **2 parametri** la varianta funcție membră (greșit! `*this` este deja operandul stâng → doar **1 parametru**!).
  - Compararea `char*` prin `==` în loc de `strcmp`.
  - Uitarea comparării atributelor moștenite din clasa de bază!

---

#### `POO-25`: Operatorii de Inserție (`operator<<`) și Extragere (`operator>>`)
- **Surse curs:** `OOP_curs1_2026.pdf` (s5); `OOP_curs3_2026.pdf` (s12, s14); `OOP_curs4_2026.pdf` (s11–s12)
- **Apariții examen:** **V1 (Q5 — `operator<<`)**, **V2 (Q5 — `operator>>`)**
- **Teorie & Reguli din curs:**
  - Necesită `#include <iostream>` (și `std::ostream`, `std::istream`).
  - **OBLIGATORIU funcții `friend`** (sau non-membre), deoarece operandul din stânga este fluxul (`ostream&` / `istream&`), nu un obiect al clasei noastre!
  - Returnează referință la flux (`ostream&` / `istream&`) prin `return dev;` pentru a permite înlănțuirea (`cout << a << b;`, `cin >> a >> b;`).

  1. **Operatorul de inserție `<<` (Test v1 Q5 — afișarea tuturor atributelor unui antrenament):**
     - **Semnătură:** `friend ostream& operator<<(ostream& dev, const Antrenament& a);` (al doilea operand este `const T&` — nu modifică obiectul!).
     - **Afișare polimorfică a *tuturor* atributelor în ierarhie (best practice POO):** deoarece `friend` nu poate fi `virtual`, pattern-ul consacrat este ca `operator<<` din clasa de bază `Antrenament` să apeleze o metodă virtuală `a.afiseaza(dev)` suprascrisă în fiecare derivată (`AntrenamentCardio`, `AntrenamentForta`), care apelează `Antrenament::afiseaza(dev)` și apoi afișează atributele proprii! Alternativ, se poate defini `friend ostream& operator<<` direct pe o clasă concretă derivată, afișând atât atributele moștenite cât și pe cele proprii.
     - **Protecție la `NULL` (Curs 4, s12):** `(a.nume != NULL) ? (dev << a.nume) : (dev << "N/A");`.

  2. **Operatorul de extragere `>>` (Test v2 Q5 — citirea de la tastatură a tuturor atributelor unui vehicul):**
     - **Semnătură:** `friend istream& operator>>(istream& dev, Vehicul& v);` (al doilea operand este **`T&` NEconstant** — va fi populat/modificat!).
     - **Gestionarea memoriei dinamice (Curs 3, s12):** înainte de a aloca spațiu nou pentru un atribut `char*` sau vector dinamic, se eliberează memoria veche (`delete[] v.marca;`) pentru a evita memory leaks! Se citește într-un buffer temporar `char buf[256]; dev >> buf;` și apoi se alocă exact `v.marca = new char[strlen(buf) + 1]; strcpy(v.marca, buf);` (sau se apelează `setString(v.marca, buf)`).
     - **Polimorfism la citire:** similar cu `<<`, `operator>>` pe baza `Vehicul` poate apela o metodă virtuală `v.citeste(dev)` suprascrisă în derivate (`VehiculCatB`, `VehiculCatC`), sau poate fi definit pe o clasă concretă derivată citind atât atributele din `Vehicul`, cât și pe cele proprii.

---

### Domeniul F — Tratarea Erorilor & Excepții

---

#### `POO-26`: Design by Contract vs. Defensive Programming, `assert()` vs. Excepții (`try` / `throw` / `catch`)
- **Surse curs:** `OOP_curs7_2026.pdf` (s2–s7)
- **Apariții examen:** **V1 (Q7)**, **V2 (Q7)**
- **Teorie & Reguli din curs:**
  - **Alternative de tratare a erorilor comparate în Curs 7:**
    1. *Mesaj la consolă + valoare fallback* (Curs 7, s2) — prost, programul nu poate lua decizii și produce erori de logică ulterioare.
    2. *Coduri de eroare returnate* (`return 0` / `return 1`) — sigur, dar complică apelurile și nu merge pe operatori/constructori.
    3. *Design by Contract (`assert()` din `<assert.h>` / `<cassert>`)* — formalizează **precondiții** (responsabilitatea apelantului), **postcondiții** (responsabilitatea obiectului) și **invarianți** (consistența obiectului). Potrivit pentru **erori interne (bugs)** care nu pot fi amânate și trebuie să oprească execuția.
    4. *Defensive Programming & **Exception Handling** (`try` / `throw` / `catch`)* — potrivit pentru **erori externe** (input invalid, limite de resurse/reguli de business ce pot fi rezolvate într-un alt nivel al programului, ex. `main()`).
  - **Mecanismul `try` / `throw` / `catch` (Curs 7, s4–s7):**
    - `try { ... }`: delimitează codul susceptibil să arunce o excepție; urmat obligatoriu de cel puțin un bloc `catch`.
    - `throw expr;`: aruncă excepția (poate fi tip primitiv, clasă din `<stdexcept>`, sau clasă custom derivată din `std::exception`), întrerupe fluxul normal și propagă controlul înapoi pe stiva de apeluri până la primul `catch` compatibil.
    - `catch (const TipExceptie& e) { ... }`: prinde și tratează excepția (prindere prin **referință constantă** pentru a evita object slicing și copii inutile!).
    - **Stack unwinding & RAII (Curs 7, s5):** la aruncarea unei excepții, compilatorul apelează automat destructorii tuturor obiectelor alocate pe **stack** din blocurile părăsite (obiectele alocate manual cu `new` pe heap NU se șterg automat → atenție la memory leaks!).
    - **Blocuri `catch` multiple (Curs 7, s7):** se ordonează de la cel mai specific (derivat) la cel mai general (`std::exception`).
  - **Excepții standard C++ (`#include <stdexcept>`, Curs 7, s5):**
    - `std::exception` (clasa părinte, cu metoda virtuală `const char* what() const noexcept`)
    - Subclase de erori de alocare/cast/RTTI: `std::bad_alloc`, `std::bad_cast`, `std::bad_typeid`
    - `std::logic_error` → `std::domain_error`, `std::invalid_argument`, `std::length_error`, `std::out_of_range`
    - `std::runtime_error` → `std::overflow_error`, `std::range_error`
  - **Excepții customizabile (Curs 7, s7):**
    ```cpp
    #include <exception>
    class LimitaDepasitaException : public std::exception {
        const char* msg;
    public:
        LimitaDepasitaException(const char* m) : msg(m) {}
        const char* what() const noexcept override { return msg; }
    };
    ```
    *(Notă curs: dacă mesajul este alocat dinamic `char*` ca în `NoDataException` din Curs 7, s7, trebuie implementați și copy ctor + `operator=` + destructor — Rule of 3!)*
- **Capcane / Distractori la Q7:**
  - Apelarea metodei care aruncă excepția în `main()` **fără** bloc `try { ... } catch (...) { ... }` → programul se termină abrupt cu `std::terminate()` și nu demonstrează tratarea excepției!
  - Prinderea excepției prin valoare (`catch (std::exception e)`) în loc de referință (`catch (const std::exception& e)`) → **object slicing** (se pierde mesajul/tipul excepției derivate!).
  - Aruncarea unui pointer alocat cu `new` (`throw new std::runtime_error(...)`) — anti-pattern C++; excepțiile se aruncă **prin valoare** (`throw std::runtime_error("...");`) și se prind **prin referință constantă**.
  - Omiterea verificării regulii de business suplimentare din context (ex. în V1 calificarea instructorului / în V2 permisul șoferului pentru categoria vehiculului, pe lângă limita numerică de 2 antrenamente / 1 mașină).

---

### Domeniul G — Concepte Conexe din Cursurile 8–9

---

#### `POO-27`: Operatori de Conversie C++ (`dynamic_cast`, `static_cast`) și RTTI (`typeid`) *(Conexiune opțională cu Q7)*
- **Surse curs:** `OOP_curs5_2026.pdf` (s12); `OOP_curs8_2026.pdf` (s2–s5)
- **Apariții examen:** Nu sunt ceruți explicit, dar pot apărea ca mecanism alternativ dacă în Q7 verificarea compatibilității (instructor ↔ tip antrenament sau șofer ↔ categorie vehicul) se face inspectând tipul dinamic al pointerului `Base*`.
- **Reguli din curs:**
  - **`dynamic_cast<Derived*>(basePtr)` (Curs 8, s3):** downcasting polimorfic verificat la **runtime** (necesită minim o funcție `virtual` în bază). Returnează `NULL` la eșec pentru pointeri și aruncă `std::bad_cast` pentru referințe. Obligatoriu în moștenirea virtuală.
  - **`static_cast<Type>(expr)` (Curs 8, s2):** conversie la **compilare**, fără verificări la runtime — nerecomandat pentru downcasting polimorfic.
  - **`typeid(*ptr).name()` (Curs 5, s12, `<typeinfo>`):** RTTI pentru recuperarea numelui tipului dinamic (aruncă `std::bad_typeid` pe pointer `NULL`).
  - **Notă de design (OCP):** În arhitectura pentru Q1/Q7, verificarea compatibilității printr-o metodă virtuală polimorfică (ex. `virtual const char* getTip() const = 0;` sau `virtual char getCategorie() const = 0;`) este **superioară** folosirii `dynamic_cast` / `typeid`, deoarece respectă **Open-Closed Principle** la diversificarea ofertei în viitor!

---

## 4. Analiză Granulară & Modele de Rezolvare de Referință (V1 și V2)

Această secțiune oferă agentului Carbon **instanțieri concrete, compilabile și aliniate la stilul cursului** pentru ambele variante, mapate exact pe fiecare subpunct Q1–Q7.

### 4.1. Model de Referință — Test v1 (`1.jpeg`, Sală de Fitness)

#### Q1 (6p) — Diagramă de Arhitectură & Justificare
```mermaid
classDiagram
    class IActivitate {
        <<interface>>
        +virtual double calculeazaCalorii() const = 0
        +virtual void afiseaza(ostream&) const = 0
        +virtual ~IActivitate() = default
    }

    class Antrenament {
        <<abstract>>
        #char* denumire
        #int durataMinute
        +Antrenament(const char*, int)
        +virtual ~Antrenament()
        +const char* getDenumire() const
        +virtual const char* getTip() const = 0
        +void afiseaza(ostream&) const override
    }

    class AntrenamentCardio {
        -int ritmCardiacTinta
        -char* echipament
        +AntrenamentCardio(...)
        +AntrenamentCardio(const AntrenamentCardio&)
        +AntrenamentCardio& operator=(const AntrenamentCardio&)
        +~AntrenamentCardio() override
        +friend bool operator==(const AntrenamentCardio&, const AntrenamentCardio&)
        +double calculeazaCalorii() const override
        +const char* getTip() const override
        +void afiseaza(ostream&) const override
        +bool esteIntensitateRidicata() const
    }

    class AntrenamentForta {
        -double greutateMaximaKg
        +AntrenamentForta(...)
        +AntrenamentForta(const AntrenamentForta&)
        +~AntrenamentForta() override
        +double calculeazaCalorii() const override
        +const char* getTip() const override
        +void afiseaza(ostream&) const override
        +bool necesitaEchipamentSpecial() const
    }

    class Instructor {
        -char* nume
        -char** calificari
        -int nrCalificari
        -Antrenament* antrenamente[2]
        -int nrAntrenamente
        +Instructor(...)
        +Instructor(const Instructor&)
        +~Instructor()
        +bool areCalificare(const char* tip) const
        +int getNrAntrenamente() const
        +void asigneazaAntrenament(Antrenament*)
    }

    class SalaFitness {
        -char* numeSala
        -Antrenament** antrenamente
        -int nrAntrenamente
        -Instructor** instructori
        -int nrInstructori
        +void adaugaAntrenament(Antrenament*, Instructor*)
        +void stergeAntrenament(const char* denumire)
    }

    IActivitate <|.. Antrenament : implementeaza (public)
    Antrenament <|-- AntrenamentCardio : mostenire (public)
    Antrenament <|-- AntrenamentForta : mostenire (public)
    SalaFitness *-- Antrenament : compozitie
    SalaFitness o-- Instructor : agregare
    Instructor o-- Antrenament : agregare (max 2)
```

> **Verificarea constrângerilor Q1:**
> - Conține cel puțin o interfață (`IActivitate` — fără atribute, toate metodele `= 0`) și o clasă abstractă (`Antrenament` — are atribute + metode concrete + `getTip() = 0`).
> - Fiecare clasă concretă/abstractă are min. 1 atribut și 1 metodă non-specială; derivatele (`AntrenamentCardio`, `AntrenamentForta`) au fiecare cel puțin 1 atribut în plus și 1 metodă nouă în plus față de cele moștenite.
> - **OCP respectat:** pentru un tip nou de antrenament (ex. `AntrenamentYoga`), se adaugă o nouă clasă derivată din `Antrenament` fără a modifica `SalaFitness` sau `Instructor`.

#### Q2 (3p) — Declararea completă a clasei derivate concrete (`AntrenamentCardio`, cu `operator=` și `operator==` ca funcție `friend`)
```cpp
class AntrenamentCardio : public Antrenament {
private:
    int ritmCardiacTinta;
    char* echipament;
public:
    AntrenamentCardio();
    AntrenamentCardio(const char* denumire, int durataMinute, int ritmCardiacTinta, const char* echipament);
    AntrenamentCardio(const AntrenamentCardio& other);
    ~AntrenamentCardio() override;

    AntrenamentCardio& operator=(const AntrenamentCardio& other);
    friend bool operator==(const AntrenamentCardio& a, const AntrenamentCardio& b);

    double calculeazaCalorii() const override;
    const char* getTip() const override;
    void afiseaza(std::ostream& out) const override;
    bool esteIntensitateRidicata() const;
};
```

#### Q3 (2p) — Implementarea constructorului cu parametri + utilizare în `main()`
```cpp
AntrenamentCardio::AntrenamentCardio(const char* denumire, int durataMinute,
                                     int ritmCardiacTinta, const char* echipament)
    : Antrenament(denumire, durataMinute),
      ritmCardiacTinta(ritmCardiacTinta),
      echipament(NULL) {
    if (echipament != NULL) {
        this->echipament = new char[strlen(echipament) + 1];
        strcpy(this->echipament, echipament);
    }
}

// Secventa in main():
AntrenamentCardio ac("Spinning", 45, 165, "Bicicleta");
```

#### Q4 (2p) — Constructor de copiere implementat ca constructor care deleagă (pentru o altă clasă, ex. `AntrenamentForta`)
```cpp
// Presupunand ctor principal: AntrenamentForta(const char* denumire, int durata, double greutateMax)
AntrenamentForta::AntrenamentForta(const AntrenamentForta& other)
    : AntrenamentForta(other.denumire, other.durataMinute, other.greutateMaximaKg) {
    // Delegarea apeleaza constructorul cu parametri al aceleiasi clase,
    // care la randul sau apeleaza Antrenament(...) si face deep copy pentru denumire.
    // NOTA: Lista de initializare NU poate contine alti membri langa delegare!
}
```

#### Q5 (2p) — Supradefinirea operatorului de inserție (`operator<<`)
```cpp
// In clasa Antrenament:
// friend std::ostream& operator<<(std::ostream& out, const Antrenament& a);

std::ostream& operator<<(std::ostream& out, const Antrenament& a) {
    a.afiseaza(out); // delegare polimorfica -> afiseaza toate atributele (baza + derivata)
    return out;
}
```

#### Q6 (2p) — Apel metodă suprascrisă prin pointer la clasa de bază abstractă (`main()`)
```cpp
Antrenament* ptr = new AntrenamentCardio("HIIT", 30, 175, "Banda");
std::cout << ptr->getTip() << " - Calorii: " << ptr->calculeazaCalorii() << std::endl; // late binding
delete ptr;
ptr = NULL;
```

#### Q7 (3p) — Metodă cu aruncare de excepție (> 2 antrenamente / antrenor) + utilizare în `main()`
```cpp
// In clasa SalaFitness:
void SalaFitness::adaugaAntrenament(Antrenament* a, Instructor* instr) {
    if (a == NULL || instr == NULL) {
        throw std::invalid_argument("Antrenament sau instructor invalid (NULL).");
    }
    if (!instr->areCalificare(a->getTip())) {
        throw std::runtime_error("Instructorul nu are calificare pentru acest tip de antrenament.");
    }
    if (instr->getNrAntrenamente() >= 2) {
        throw std::runtime_error("Un antrenor nu poate avea mai mult de doua antrenamente.");
    }
    // adaugare in colectia salii + atribuire catre instructor
    instr->asigneazaAntrenament(a);
    adaugaInListaSalii(a);
}

// Secventa in main():
try {
    sala.adaugaAntrenament(a1, &instr1);
    sala.adaugaAntrenament(a2, &instr1);
    sala.adaugaAntrenament(a3, &instr1); // arunca std::runtime_error
} catch (const std::exception& e) {
    std::cerr << "Eroare la adaugare: " << e.what() << std::endl;
}
```

---

### 4.2. Model de Referință — Test v2 (`2.jpeg`, Firmă de Închirieri Auto)

#### Q1 (6p) — Diagramă de Arhitectură & Justificare
```mermaid
classDiagram
    class IInchiriabil {
        <<interface>>
        +virtual double calculeazaTarifZilnic() const = 0
        +virtual void afiseaza() const = 0
        +virtual ~IInchiriabil() = default
    }

    class Vehicul {
        <<abstract>>
        #char* marca
        #char* nrInmatriculare
        +Vehicul(const char*, const char*)
        +virtual ~Vehicul()
        +const char* getMarca() const
        +virtual char getCategorieNecesara() const = 0
        +virtual void citeste(istream&)
    }

    class VehiculCatB {
        -int nrLocuri
        -char* tipCaroserie
        +VehiculCatB(...)
        +VehiculCatB(const VehiculCatB&)
        +VehiculCatB& operator=(const VehiculCatB&)
        +bool operator==(const VehiculCatB&) const
        +~VehiculCatB() override
        +double calculeazaTarifZilnic() const override
        +void afiseaza() const override
        +char getCategorieNecesara() const override
        +void citeste(istream&) override
        +bool estePotrivitFamilie() const
    }

    class VehiculCatC {
        -double tonajMaxim
        -char* tipRemorca
        +VehiculCatC(...)
        +~VehiculCatC() override
        +double calculeazaTarifZilnic() const override
        +void afiseaza() const override
        +char getCategorieNecesara() const override
        +void citeste(istream&) override
        +bool necesitaAtestatMarfa() const
    }

    class Sofer {
        -char* nume
        -char* categoriiPermis
        -Vehicul* vehiculInchiriat
        +Sofer(...)
        +~Sofer()
        +bool arePermisPentru(char categorie) const
        +bool areVehiculInchiriat() const
        +void asigneazaVehicul(Vehicul*)
    }

    class FirmaInchirieri {
        -char* numeFirma
        -Vehicul** flota
        -int nrVehicule
        -Sofer** soferi
        -int nrSoferi
        +void adaugaSofer(Sofer*)
        +void stergeSofer(const char* nume)
        +void adaugaInchiriere(Sofer*, Vehicul*)
    }

    IInchiriabil <|.. Vehicul : implementeaza (public)
    Vehicul <|-- VehiculCatB : mostenire (public)
    Vehicul <|-- VehiculCatC : mostenire (public)
    FirmaInchirieri *-- Vehicul : compozitie
    FirmaInchirieri o-- Sofer : agregare
    Sofer o-- Vehicul : agregare (max 1)
```

#### Q2 (3p) — Declararea completă a clasei derivate concrete (`VehiculCatB`, cu `operator=` și `operator==` ca funcție membră)
```cpp
class VehiculCatB : public Vehicul {
private:
    int nrLocuri;
    char* tipCaroserie;
public:
    VehiculCatB();
    VehiculCatB(const char* marca, const char* nrInmatriculare, int nrLocuri, const char* tipCaroserie);
    VehiculCatB(const VehiculCatB& other);
    ~VehiculCatB() override;

    VehiculCatB& operator=(const VehiculCatB& other);
    bool operator==(const VehiculCatB& other) const; // functie membra const!

    double calculeazaTarifZilnic() const override;
    void afiseaza() const override;
    char getCategorieNecesara() const override;
    void citeste(std::istream& in) override;
    bool estePotrivitFamilie() const;
};
```

#### Q3 (2p) — Implementarea constructorului cu parametri + utilizare în `main()`
```cpp
VehiculCatB::VehiculCatB(const char* marca, const char* nrInmatriculare,
                         int nrLocuri, const char* tipCaroserie)
    : Vehicul(marca, nrInmatriculare),
      nrLocuri(nrLocuri),
      tipCaroserie(NULL) {
    if (tipCaroserie != NULL) {
        this->tipCaroserie = new char[strlen(tipCaroserie) + 1];
        strcpy(this->tipCaroserie, tipCaroserie);
    }
}

// Secventa in main():
VehiculCatB auto1("Volkswagen", "B-123-ABC", 5, "Sedan");
```

#### Q4 (2p) — Implementarea destructorului pentru o clasă derivată din clasa abstractă
```cpp
VehiculCatB::~VehiculCatB() {
    delete[] tipCaroserie;
    tipCaroserie = NULL;
    // Destructorul clasei de baza (~Vehicul) este apelat automat de compilator;
    // NU se apeleaza explicit!
}
```

#### Q5 (2p) — Supradefinirea operatorului de extragere (`operator>>`)
```cpp
// In clasa Vehicul:
// friend std::istream& operator>>(std::istream& in, Vehicul& v);

std::istream& operator>>(std::istream& in, Vehicul& v) {
    v.citeste(in); // citeste marca, nrInmatriculare + atributele derivatei (cu dealocare + realocare)
    return in;
}

// Exemplu metoda virtuala in Vehicul (eliberare + realocare sigura pentru char*):
void Vehicul::citeste(std::istream& in) {
    char buf[256];
    in >> buf;
    delete[] marca;
    marca = new char[strlen(buf) + 1];
    strcpy(marca, buf);

    in >> buf;
    delete[] nrInmatriculare;
    nrInmatriculare = new char[strlen(buf) + 1];
    strcpy(nrInmatriculare, buf);
}
```

#### Q6 (2p) — Apel metodă suprascrisă prin pointer la clasa de bază abstractă (`main()`)
```cpp
Vehicul* ptr = new VehiculCatB("Dacia", "B-99-OOP", 5, "Hatchback");
std::cout << "Categorie: " << ptr->getCategorieNecesara()
          << ", Tarif: " << ptr->calculeazaTarifZilnic() << std::endl; // late binding
delete ptr;
ptr = NULL;
```

#### Q7 (3p) — Metodă cu aruncare de excepție (cel mult o mașină / șofer) + utilizare în `main()`
```cpp
// In clasa FirmaInchirieri:
void FirmaInchirieri::adaugaInchiriere(Sofer* s, Vehicul* v) {
    if (s == NULL || v == NULL) {
        throw std::invalid_argument("Sofer sau vehicul invalid (NULL).");
    }
    if (s->areVehiculInchiriat()) {
        throw std::runtime_error("Un sofer poate inchiria cel mult o masina.");
    }
    if (!s->arePermisPentru(v->getCategorieNecesara())) {
        throw std::runtime_error("Soferul nu detine permis pentru categoria acestui vehicul.");
    }
    s->asigneazaVehicul(v);
}

// Secventa in main():
try {
    firma.adaugaInchiriere(&sofer1, v1);
    firma.adaugaInchiriere(&sofer1, v2); // arunca std::runtime_error
} catch (const std::exception& e) {
    std::cerr << "Eroare inchiriere: " << e.what() << std::endl;
}
```

---

## 5. Harta Completă a Celor 9 Cursuri PDF & Delimitarea Scope-ului (Testat vs. Netestat în V1/V2)

Pentru ca Agentul Carbon să distingă precis între **conceptele din programa cursului care apar în cele 2 variante** și **conceptele predate în cele 9 PDF-uri dar neacoperite în cele 2 variante de test (25.11.2025)**, tabelul de mai jos inventariază integral toate cele 9 cursuri:

| Curs PDF | Slide-uri | Concepte PREZENTE în Test v1 & Test v2 | Concepte din PDF care NU apar direct în V1 / V2 |
| :--- | :---: | :--- | :--- |
| **`OOP_curs1_2026.pdf`** | 16 | Încapsulare, abstractizare, clase/obiecte, `public`/`private`, `::`, referințe `&`, `const` (variabile, `const T&`, metode `const`), `new`/`delete`/`new[]`/`delete[]`/`NULL`, `this`, constructori (default, parametri, copiere — deep vs shallow), destructor (RAII), `cin >>` / `cout <<` | Programare procedurală vs POO (istoric/metrici), `struct` C vs C++, parametri cu valori implicite, `namespace` (`using namespace`), pure OOP (Smalltalk), pointer `int* const` vs `const int*` (indirect) |
| **`OOP_curs2_2026.pdf`** | 13 | `const` recap (obiecte `const`, referințe `const`), `= default` / `= delete`, liste de inițializare, **constructori care deleagă** *(V1 Q4)*, funcții `friend` *(V1 Q2, Q5; V2 Q5)*, agregare vs. compoziție *(Q1)* | Atribute și funcții membre `static` (BSS/Data, fără `this`/`const`), `inline` (și `inline static` C++17, `#define` vs `inline`), pseudoconstructori (`int x(3)`), overload `int` vs `int&`, `char*` vs `const char*`, clase `friend` |
| **`OOP_curs3_2026.pdf`** | 14 | Supradefinirea operatorilor (reguli generale, precedență/asociativitate/aritate, membru vs `friend`), `lvalue`/`prvalue`, **`operator=`** *(Q2)*, **`operator==`** *(V1 Q2 `friend`, V2 Q2 membru)*, **`operator<<`** *(V1 Q5)*, **`operator>>`** *(V2 Q5)*, Rule of 0 / 3 / 5, copy elision & ctor copiere vs `operator=` | Operatori aritmetici (`+`, `-` unar/binar), incrementare/decrementare prefixată vs postfixată (`++x` vs `x++`, parametru dummy `int`), operatori relaționali (`<`, `>=`), atribuire compusă (`+=`), indexare `[]`, supradefinirea `operator new` / `delete` |
| **`OOP_curs4_2026.pdf`** | 15 | Moștenire (`IS-A`), agregare vs. moștenire, vizibilitate (`private`/`protected`/`public`), tipuri de derivare (`public`/`protected`/`private`), apel ctor bază în lista de inițializare *(Q3)*, non-moștenirea ctor/dtor/`operator=`/`friend`, apel `Base::operator=` în derivată *(Q2)*, ordinea destructorilor *(V2 Q4)*, upcasting & object slicing *(Q6)*, OCP & LSP, pattern `setString`/`clearString` | Shadowing de atribute, `#pragma once`, conversie `Derived = Base` prin `operator=(const Base&)`, moștenire explicită de constructori `using Base::Base;` |
| **`OOP_curs5_2026.pdf`** | 12 | Early binding vs. late binding, tip static vs. tip dinamic, funcții `virtual`, `override` vs. name hiding vs. `overload`, **VTABLE și VPTR** *(Q6)*, **destructori virtuali** *(V2 Q4, Q6)*, constructori/funcții statice nu pot fi virtuali | Moștenirea virtuală (`virtual public`, diamond problem în profunzime), `final` (metode/clase), Named Constructor Idiom (ctor `private` + metodă `static`), `typeid` (RTTI), `decltype`, inițializare uniformă `{}` |
| **`OOP_curs6_2026.pdf`** | 13 | **Clase abstracte** (`= 0`) *(Q1, Q2, Q6)*, **clase concrete** *(Q2)*, **interfețe** *(Q1)*, destructori virtuali puri (`= 0` + `{}`), comparație clasă abstractă vs. interfață, tight vs. loose coupling, Dependency Injection, **SOLID** (SRP, OCP, LSP, ISP, DIP) | Studiu de caz detaliat pe structura de directoare/headere pentru DIP (`engines/` vs `car/IPropulsion.h`), derivare clasă abstractă din clasă concretă |
| **`OOP_curs7_2026.pdf`** | 11 | Erori interne vs. externe, Design by Contract (precondiții, postcondiții, invarianți), Defensive Programming, **`try`/`throw`/`catch`** *(Q7)*, ierarhia `std::exception` (`<stdexcept>`), excepții customizabile (`what() const noexcept`), stack unwinding, **diagramă arhitecturală model** *(s11 — șablon direct pentru Q1!)* | `assert()`, coduri de eroare, **Testarea software** (unit/integration/system/regression tests, white-box vs black-box, equivalence partitioning, boundary value analysis, decision tables, state transitions, branch/path coverage, Control Flow Graph & complexitate ciclomatică $M = E - N + 2P$, Catch2 / GoogleTest) |
| **`OOP_curs8_2026.pdf`** | 14 | *(Doar conexiune opțională la Q7)* `dynamic_cast` / `static_cast` pentru downcasting în ierarhii polimorfice | `const_cast`, `reinterpret_cast`, **Funcții template**, **Clase template** (`Pair`, `Vector<T>`, `Stack<T>`), parametri non-tip și valori default în template-uri, membri statici în template-uri, cele 4 cazuri de derivare cu clase template, instanțiere recursivă la compilare (`Factorial<N>`) |
| **`OOP_curs9_2026.pdf`** | 22 | *(Nu sunt cerute explicit ca denumire în V1/V2; structurile Q1 reflectă compoziție + interfețe similare cu Mediator/Strategy)* | **Design Patterns (GoF — 21 pattern-uri predate):** <br>• *Creational:* Singleton, Builder, Factory Method, Abstract Factory, Prototype <br>• *Structural:* Adapter, Proxy, Facade, Flyweight, Composite, Decorator, Bridge <br>• *Behavioral:* Observer, Memento, Strategy, State, Template Method, Iterator, Mediator, Interpreter, Visitor, Command, Chain of Responsibility |

---

## 6. Semnale de Proiectare pentru Generare de Quiz / Evaluare (Rezumat Executiv pentru Agentul Carbon)

Dacă Agentul Carbon va genera **întrebări de tip quiz, grile, exerciții de cod sau noi variante de test** pe baza acestui fișier, distribuția de importanță extrasă din Test v1 și Test v2 este:

1. **Cluster 1 — Arhitectură POO, Relații & Abstracții (30% din punctaj — Q1):**
   - Core: `POO-02`, `POO-06`, `POO-07`, `POO-08` (mai ales **OCP** și **DIP**), `POO-09`, `POO-13`, `POO-14`.
   - *Tipuri ideale de întrebări:* diferența agregare vs. compoziție (ciclu de viață); clasă abstractă vs. interfață; tabelul de vizibilitate și tipurile de derivare; detectarea încălcării OCP/DIP/LSP într-o diagramă sau cod.
2. **Cluster 2 — Membri Speciali, Rule of 3 & Operatori (45% din punctaj — Q2, Q3, Q4, Q5):**
   - Core: `POO-03`, `POO-05`, `POO-16`, `POO-17`, `POO-18`, `POO-19` *(V1)*, `POO-20` *(V2)*, `POO-21`, `POO-22`, `POO-23`, `POO-24`, `POO-25`.
   - *Tipuri ideale de întrebări:* semnătura corectă a `operator=` (de ce `T&`, de ce `const T&`, `this != &other`, apel `Base::operator=`); `operator==` `friend` (2 parametri, fără `const` final) vs. membru (1 parametru, cu `const` final); reguli delegating constructor (interdicția altor inițializatori în listă); ordinea execuției constructorilor/destructorilor și necesitatea `virtual ~Base()`; de ce `<<` și `>>` sunt obligatoriu `friend` și de ce `>>` primește referință non-const.
3. **Cluster 3 — Polimorfism Dinamic & Mecanică Runtime (10% din punctaj — Q6):**
   - Core: `POO-10`, `POO-11`, `POO-12`, `POO-13`, `POO-15`.
   - *Tipuri ideale de întrebări:* tip static vs. tip dinamic; condițiile pentru late binding; diferența `overload` / `name hiding` / `override`; rolul `VTABLE`/`VPTR`; object slicing vs. upcasting; ce metode pot fi apelate prin `Base*`.
4. **Cluster 4 — Excepții & Reguli de Business (15% din punctaj — Q7):**
   - Core: `POO-26` *(+ comparație cu `POO-27`)*.
   - *Tipuri ideale de întrebări:* `assert()` (erori interne) vs. `try`/`throw`/`catch` (erori externe); prindere prin `const std::exception&` vs. prin valoare (slicing); ordinea blocurilor `catch`; stack unwinding (stack vs. heap); scrierea unei clase de excepție custom derivată din `std::exception`.
