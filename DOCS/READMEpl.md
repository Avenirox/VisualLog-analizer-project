# Visual Log - Darmowy wizualizer logów i nie tylko

## O projekcie
Ten projekt został stworzony z myślą o zfrustrowanych debugerach kodu. Aplikacja może pomóc z różnymi typami logów, podświetla np. frazy error, warn. Program równierz filtruje i zaznacza frazy użytkownika, debuger może równierz przypinać incydenty w logach. Aplikacja używa darmowego modelu AI w  inspektorze.

## Tech Stack
1. HTML,
2. CSS,
3. JS,
4. TS,
5. Node.js,
6. Tailwind,
7. React

## Jak uruchomić projekt lokalnie? Poradnik..
- Upewnij się że masz **Node.js** zainstalowanego na urządzeniu. Jeśli go nie masz, pobierz go z [Oficjalnej strony node.js](https://nodejs.org).
- Równierz upewnij się że **Git** jest na twoim urządzeniu.
- Jeśli masz gita zclonuj projekt (w miejsce linku wstaw z githuba link projektu):
  ```bash
  git clone https://github.com
  ```

## Instalacja
**Po pierwsze, upewnij sie że wykonałeś *Jak uruchomić projekt lokalnie?***
  1. Idź do folderu frontendu i pobierz moduły:
      ```bash
      cd frontend/VisualLog
      npm install
      ```
  2. W następnym terminalu pobierz moduły backendu:
      ```bash
      cd backend
      npm install
      ```
  3. **Konfiguracja zmiennych i URL serwera (Nie musisz tego robić, jest to tylko do działania AI)**
   * ***Konfiguracja backendu*:** Idź do folderu backendu (`cd backend`). Znajdź plik `env.example`, otwórz go i wpisz w miejsce zmiennej twój API do groqa. Potem zmień nazwę pliku na `.env`
     ```env
      GROQ_API_KEY=tutaj api
     ```
   * Nastepnie, **Idź do ``/Frontend/VisualLog/src/components/Analyze/AnalyzeMainComponents/Inspector.tsx``, znajdź linie **420**, i zmień na adres serwera na URL twojego backendu:**
   ```tsx
      const serverAddress = 'http://192.168.100.100:3000'; // HERE! You must change it to your backend server address!!!
   ```

4. **Uruchomienie programu:**
   Otwórz 2 rózne terminale i w wpisz:
   * **W folderze frontendu w pierwszym terminalu:**
     ```bash
     npm run dev
     ```
   * **W folderze backendu w drugim terminalu:**
     ```bash
     node server.js
     ```
     *(Jeśli zmienisz`.env` konfiguracje pózniej, pamiętaj o restarcie serwera node poprzez zatrzymanie i uruchomienie `node server.js` jeszcze raz. React restartuje automatycznie).*

**Mam nadzieję że działa!**

## 📄 Licencja
Projekt jest pod licencją **GNU GPLv3 License** - zobacz ją - [LICENSE](LICENSE/GNUGPLv3License.txt).
Copyright © 2026 AveniroxTM. Projekt jest open-source.

**Miłego dnia/nocy I baw się dobrze z programem!**   
*Zespół Avenirox*
