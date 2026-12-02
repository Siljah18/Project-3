# Product Store

**Tekijä(t):** Silja Jahnukainen

## Projektisuunnitelma

### Projektin idea

Käyttäjä voi etsiä tuotteita. Sovellus hakee tuotteiden tietoja Fake Store API:sta. Käyttäjä voi etsiä hakusanalla tai valita kategorian.  Verkkosivulla näkyy tuotteen nimi, kuva, hinta sekä kategoria. Tarkoituksena on käyttää ulkoisia kirjastoja, kuten Axiosia, jQueryä ja SweetAlert2:ta projektissa.

### Suunnitellut toiminnot

- Käyttäjä voi hakea tuotteita valitsemalla kategorian, esimerkiksi korut.
- Käyttäjä voi hakea nimellä tuotetta.
- Hintasuodattimen avulla voi rajata tuotteita tietyn hintavälin mukaan.
- Tuotteita voi myös etsiä halvimmasta kalleimpaan, tai toisinpäin.

### Rautalankamalli / luonnos

![Rautalankamalli](img/img3.png)

## Verkkolinkit

- **Julkaistu sovellus:** [https://productstore-project3.netlify.app]
- **GitHub-repositorio:** [https://github.com/Siljah18/Project-3]
- **Projektin videoesittely:** [https://video.laurea.fi/media/Project+3+-+Product+store/0_cjjrg8p7]

## Tietoja sovelluksesta

**[Product Store]** on verkkosovellus, jossa voi etsiö tuotteita hakusanan, kategorian tai hinnan mukaan. Sovellus hakee tuotetiedot Fake Store API -rajapinnasta. Tuotteesta näytetään kuva, nimi, hinta sekä sen kategoria.

## Teknologiat

Käytin HTML:ää sivun rakenteen tekemiseen, esimerkiksi hakukenttiin ja painikkeisiin. CSS:ää käytin hienon ulkoasun toteuttamiseen, eli fonttien, painikkeiden ja asettelun muokkaamiseen. Bootstrapia käytin tässä tukena auttamaan tekemään sivusta siistimmän. JavaScriptiä käytin toimintojen toimivuuden mahdollistamiseen. Käytin myös jQueryä lisäämään ja poistamaan tuotteet verkkosivulta. Käytin Axios-kirjastoa hakemaan tuotetiedot API-rajapinnasta. Lisäksi, SweetAlert2 -kirjasto oli käytössä popup-ikkunailmoitukseen, kun tuotteita ei löytynyt. 

## Sovelluksen käyttö

1. Avaa julkaistu sovellus yllä olevasta linkistä.
2. Selaa tuotteita verkkosivulla.
3. Hae tuotetta kirjoittamalla nimi hakukenttään tai valitsemalla kategoria. 
4. Paina Search -painiketta saadaksesi tulokset.
4. Voit myös suodattaa hakutuloksia määrittämällä minimi- ja maksimihinnan ja painamalla Filter -painiketta. Hakutulokset voi myös laittaa järjestykseen hinnan mukaan.
5. Hakutulokset päivittyy näytölle.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

## Kuvakaappaukset

![Kuvakaappaus sovelluksesta](img/img1.png)
![Kuvakaappaus sovelluksesta](img/img2.png)

## Tunnetut virheet / puutteet

**Ei tunnettuja virheitä.**


## Oma arvio ja oppimisen reflektointi

Onnistuin tekemään oikeat koodit projektin toimimisen saavuttamiseksi. Myös tuotteiden suodatus onnistui hyvin. Sain ulkoiset kirjastot toimimaan koodissa. Haastavaa oli eri komentojen käyttäminen ja niiden ymmärtäminen. Jos aikaa olisi enemmän, tekisin sovellukseen lisää monipuolisia toimintoja, jotka parantavat sen käytettävyyttä. Tekisin esimerkiksi "Lisää suosikiksi" -toiminnon. 

Opin lisää JavaScriptistä ja sen toiminnoista sekä siitä, miten ulkoisia kirjastoja voi hyödyntää verkkosivullani tavallisen JavaScriptin kanssa. HTML ja CSS olivat minulle jo tutumpia, joten pääsin hyödyntämään niiden ominaisuuksia verkkosivun rakenteeseen ja ulkoasuun liittyen. Opin hakemaan tuotteita Axios-kirjaston avulla. Opin myös käyttämään SweetAlert2-kirjastoa "No products found!" -ilmoituksen mahdollistamiseen. JQueryä käytin elementtien tekemiseen ja lisäämiseen sivulle ja esimerkiksi hinnan suodattamisen klikkaustapahtumaan. Käytin Bootstrapia sivun ulkoasun parantamiseen, erityisesti painikkeisiin ja valikkoihin.

Haluaisin oppia ymmärtämään lisää erilaisia koodin käskyjä ja hahmottamaan, missä tilanteissa niitä käytetään. Lisäksi haluan oppia lisää API-rajapintojen hyödyntämisestä erilaisissa sovelluksissa. Epäselvää oli ajoittain ymmärtää, mitkä asiat olivat ulkoisten kirjastojen tuotosta ja mitkä olivat osa tavallista JavaScriptiä. Onnistuin kuitenkin tekemään toimivan sovelluksen ja täytin mielestäni kaikki kriteerit.

Oma arvio projektista: **10/10 pistettä**

## Lähteet ja kiitokset

- [freeCodeCamp - How to Use Fetch to Make AJAX Calls in JavaScript](https://www.freecodecamp.org/news/how-to-use-fetch-api/)
- [W3Schools - The Logical AND operator (&&)](https://www.w3schools.com/jsref/jsref_oper_and.asp)
- [W3Schools - The select element](https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_select)
- [MDN Web Docs - HTML input element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input)
- [Fake Store API](https://fakestoreapi.com )
- [MDN Web Docs - Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN Web Docs - Array.sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [jQueury API - empty()](https://api.jquery.com/empty)
- [jQueury API - append()](https://api.jquery.com/append)
- [jQuery Learning Center - Manipulating Elements](https://learn.jquery.com/using-jquery-core/manipulating-elements)


- Käytetty tekoälytyökalu: ChatGPT
  - Käytettiin koodin toiminnan ymmärtämiseen ja joidenkin JavaScript -toimintojen luomiseen sekä koodin virheiden etsimiseen. 

  ## Lisenssi

Tämä projekti on lisensoitu MIT-lisenssillä.

Lisätietoa lisenssin lisäämisestä GitHub-projektiin:
https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository