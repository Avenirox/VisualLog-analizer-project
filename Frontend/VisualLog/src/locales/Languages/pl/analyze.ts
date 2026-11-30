export default {
    header: "Importowanie pliku",
    dropHeader: "Upuść plik tutaj...",

    subHeader: "Kliknij tutaj by wybrać plik z dysku lub upuść go tutaj.",

    fileInfo: {
        header: "--- Informacje o pliku ---",

        name: "NAZWA PLIKU: ",
        uploaded: "IMPORTOWANY: ",
        size: "ROZMIAR PLIKU: ",
        type: "TYP PLIKU: ",
        last: "OSTATNIA AKTUALIZACJA: ",
        char: "ZNAKI: ",

        accept: "Zaakceptować i przeanalizować ten plik? [Y - tak | N - nie]",

        undefined: "[ERROR] Nie udało się obliczyć!",
        accepted: "[INFO] Analizowanie pliku {fileName}...",
        decline: "[INFO] Powracanie do importowania pliku..."
    },


    //second step (AnalyzeMain.tsx)

    lineClickedMenu: {
        text: "Tekst linii",
        rawHTML: "Surowy HTML"
    },

    rightSideMenu: {
        main: {
            header: "Menu główne",

            btns: {
                select: "Filtruj frazy",
                quick: "Szybkie statystyki",
                operators: "Operatory logiczne",
                filter: "Filtruj linie",
                inspector: "Inspektor linii",
                regex: "Frazy regex (dla zaawansowanych)",
                incident: "Analizer incydentów",
                export: "Eksportuj plik"
            }
        },
        logViewer: {
            analize: 'Analizuj',
            pin: 'Przypnij',
            unpin: "Odepnij"
        },
        select: {
            header: "Zaznaczaj podane frazy",

            errors: "Błędy (error)",
            warn: "Ostrzeżenia (warn)",
            info: "Informacje (info)",
            success: "Sukcesy (success)",
            debug: "Debug i Logi",
            ips: "IP's (IPv4 and IPv6)",
            dates: "Daty (formaty ISO)",

            customSelect: {
                header: "Własne frazy",
                inputPlaceholder: "Wpisz frazę do zaznaczenia",
                selectedColor: "Wybrany kolor: ",
                btn: "Dodaj do fraz"
            },

            toast: {
                added: "Dodano frazę",
                addedCon: "Fraza dodana pomyślnie.",
                remove: "Fraza usunięta",
                removeCon: "Fraza została usunięta pomyślnie."
            }
        },
        quick: {
            header: 'Szybkie statystyki',

            stats: {
                errors: "Błędy: ",
                warns: "Ostrzeżenia: ",
                informations: "Informacje: ",
                success: "Sukcesy: ",
                debug: "Debug: ",
                dates: "Daty: ",
                Ips: "Protokoły IP: "
            }
        },
        operators: {
            header: "Operatory logiczne",

            yourComm: "Twoje polecenie: ",
            cancel: "Anuluj",
            apply: "Wykonaj",
            clear: "Wyczyść operatory",

            addOp: {
                header: "Dodaj operator logiczny",

                main: "Główne operatory",
                phrase: "Operatory fraz",
                var: "Zmienne"
            },
            op: {
                main: {
                    AND: "AND (oraz)",
                    OR: "OR (lub)",
                    NOT: "NOT (nie jest)"
                },
                phrase: {
                    CON: "CONTAINS (zawiera)",
                    EQU: "EQUALS (równa się)",
                    START: "STARTS_WITH (zaczyna się z)",
                    END: "ENDS_WITH (kończy się z)",
                },
                var: {
                    line: "line (kazda linia tekstu)"
                }
            },
            tuto: {
                header: "Jak używać operatorów? - prosty poradnik",

                tuto1: "System pokaże linie zawierające x",
                tuto2: "System pokaże linie zawierające hello world! (Ważne są nawiasy!)",
                tuto3: "System pokaże każdą linie, która nie zawiera hello world!",
                tuto4: "System pokaże tylko linie, ktore równają sie dokładnie {err} network unreachable!",
                tuto5: "System pokaże tylko linie, ktore zaczynają się z (warn) i (err)",
                tuto6: "System pokaże tylko linie, ktore nie mają na końcu network"
            },
            toast: {
                success: "Pomyślnie przefiltrowano",
                successCon: "Tekst został przefiltrowany pomyślnie.",
                error: "Wystąpił błąd",
                errorCon: "Tekst nie został przefiltrowany. Czy komenda jest poprawna?"
            }
        },
        filter: {
            header: "Filtruj linie",

            turn: "Włącz/Wyłącz filtrowanie",
            hide: "Ukrywanie",
            show: "Pokazywanie",
            clear: "Wyczyść wszystkie filtry",

            filterLogsStatus: "Filtruj statusy logów",
            customFilters: "Własne filtry",

            filterMenu: {
                header: 'Filtruj statusy logów',

                errors: "Błędy",
                subErrors: 'Linie które zawierają "error" lub "err" bedą widoczne/ukryte.',
                warns: "Ostrzeżenia",
                subWarns: 'Linie które zawierają "warning" lub "warn" bedą widoczne/ukryte.',
                infos: "Informacje",
                subInfos: 'Linie które zawierają "info" lub "information" bedą widoczne/ukryte.',
                success: "Sukcesy",
                subSuccess: 'Linie które zawierają "success" bedą widoczne/ukryte.',
                debug: "Debug",
                subDebug: 'Linie które zawierają "debug" bedą widoczne/ukryte',
                times: "Czas",
                subTimes: "Linie które zawierają czas timestamp bedą widoczne/ukryte",
                ips: "IP",
                subIps: "Linie które zawierają IPv4 and IPv6 bedą widoczne/ukryte",
            },
            customfilterMenu: {
                header: "Własne filtry",

                label1: "Zawiera frazę (contains)",
                desc1: "Jeśli linia zawiera podaną frazę, zostanie wyświetlona/ukryta.",
                label2: "Równa się (equals)",
                desc2: "Jeśli linia jest taka sama jak podana fraza, zostanie wyświetlona/ukryta.",
                label3: "Zaczyna się z (starts with)",
                desc3: "Jeśli linia zaczyna się tak samo jak podana fraza, zostanie wyświetlona/ukryta.",
                label4: "Kończy się z (ends with)",
                desc4: "Jeśli linia kończy się tak samo jak podana fraza, zostanie wyświetlona/ukryta",

                placeholder: "Wpisz frazę",
                strict: "Ścisły tryb",
                moreThanOneInfo: "[INFORMACJA] Jeśli chcesz podać wiecej niż jedną fraze, oddziel frazy znakami ||| (trzy pionowe kreski)"
            },

            save: "Zapisz zmiany",
            cancel: "Anuluj",
            toast: {
                changed: "Filtry zmienione",
                changeCon: "Filtry zostały zmienione.",
                clear: "Reset filtrów",
                clearCon: "Filtry zostały wyczysczone i dezaktywowane."
            }
        },
        inspector: {
            header: "Inspektor linii",
            selectLinesHeader: "Wybierz linie do inspekcji",
            selectManyHeader: "Wybierz od indeksu do indeksu",
            buttons: {
                label: "Wybierz po numerze (indeksie)",
                label2: "Od",
                label3: "Do",
                placeholder: '321',

                submit: "Zapisz do tablicy",
                inspect: "Inspektuj z AI",
                clear: "Wyczyść tablice",
                copy: "Kopiuj do schowka",
            },
            tables: {
                headerIndex: "Wybrane indeksy"
            },
            AI: {
                header: "Odpowiedź AI"
            },
            infoAI: "AI nie działa? ",
            clickHere: "KLIKNIJ TUTAJ",
            infoAI2: ' aby otworzyć google AI z zapytaniem analizy logów.',

            toast: {
                added: "Dodano linię",
                addedMany: "Dodano linie",
                addedManyCon: "Linie zostały pomyślnie dodane do inspektora.",
                addedCon: "Linia została dodana pomyślnie do inspektora.",
                err: "Błąd",
                errCon: "Wystąpił błąd. Czy liczba lub liczby są poprawne?",
                empty: "Wprowadź linię",
                emptyCon: "Nie dodałeś linii, bądź jest ona nie poprawna.",

                clear: "Wyczyszczono",
                clearCon: "Pomyślnie wyczyszczono linie.",
                started: "Łączenie...",
                startedCon: "Proszę czekać, łączenie z modelem AI...",
                connectedAI: "Połączono z AI",
                connectedAICon: "Odbieranie informacji...",
                errorAI: "Wystąpił błąd",
                errorAICon: "Nie udało się połączyć. Proszę użyć google AI (zobacz w dół)",
                copied: "Skopiowano do schowka",
                copiedCon: "Twoje linie do inspekcji zostały skopiowane."
            }
        },
        regex: {
            header: "Frazy regex",
            enter: "Wprowadź swoją frazę regex",
            filter: "Filtruj",
            clear: "Wyczyść",
            err: "Wystąpił błąd tłumaczenia. Czy regex jest poprawny?",
            toast: {
                failed: "Nie udało się przetłumaczyć regexa",
                failedCon: "Czy regex jest poprawny?",
                filtered: "Przefiltrowano",
                filteredCon: "Przefiltrowano linie",
                clear: "Wyczyszczono pomyślnie",
                clearCon: "Linie zostały wyczyszczone."
            }
        },
        incident: {
            header: "Analizer incydentów",

            summary: "Podsumowanie",
            detected: {
                ip: "Wykryte IP (v6 i v4)",
                mac: "Wykryte adresy MAC",
                emailsUser: "Wykryte emaile i nazwy użyt.",
                endpoints: "Wykryte endpointy HTTP",
                errors: "Wykryte błędy HTTP",
                secret: "Wykryte tokeny",
                linux: "Wykryte ścieżki linux i mac",
                windows: "Wykryte ścieżki windows",
                time: "Wykryte czasy i daty",
                status: "Wykryte statusy"
            },
            table: {
                line: "Linia",
                content: "Zawartość",
                count: "Liczba"
            },
            toast: {
                header: "Skopiowano do schowka",
                text: "Tekst został skopiowany do schowka.",
                added: "Podpięto linię",
                addedCon: "Linia została dodana. Otwórz menu incydentów aby zobaczyć podsumowanie.",
                unpinned: "Odpięto linię",
                unpinnedCon: "Linia została usunięta z listy.",
                whiteAdd: "Dodano do białej listy",
                whiteAddCon: "Podana fraza będzie ignorowana.",
                exists: "Fraza już istnieje.",
                existsCon: "Podana fraza znajduje się już w tablicy.",
                addSum: "Dodano podsumowanie",
                addSumCon: "Dodano własne podsumowanie.",
                empty: "Wypełnij wszystkie pola.",
                emptyCon: "Należy wypełnić wszystkie potrzebne pola.",
                export: "Trwa eksport incydentów",
                exportCon: "Rozpoczęto pobieranie pliku."
            },
            whitelist: {
                header: 'Ignorowane frazy',

                addPhrase: "Dodaj fraze",
                addPhraseEx: "Witaj, świecie!",

                save: "Dodaj"
            },
            addOwn: {
                header: "Dodaj własne podsumowania (zaawansowane)",

                name: "Nazwa podsumowania",
                placeholder: "np. linie z nazwą firmy",

                regex: "Regex podsumowania",
                placeholder2: 'np. ^[+-]?\d+$',

                cs: "Wrażliwość na wielkość liter",
                
                table: {
                    name: "Nazwa",
                    regex: "Kod regex",
                    cs: "Wrażliwość",
                    act: "Akcje",
                },

                save: "Dodaj"
            },
            export: {
                header: "Eksportuj incydenty",
                
                selectFile: "Wybierz typ pliku",
                chosen: "Wybrany typ pliku: ",

                export: "Eksportuj incydenty"
            }
        },
        export: {
            header: "Eksportuj plik",
            settings: {
                type: "Wybierz typ pliku",
                txt: "Plik tekstowy (.txt)",
                html: "Plik HTML (.html)",
                md: "Plik Markdown (.md)",
                json: "Plik JSON (.json)",
                csv: "Plik CSV (.csv)",

                name: "Podaj nazwe eksportowanego pliku",
                placeholder: "moje_logi",
                advice: "Nie musisz podawać formatu pliku (np. .html .txt) program zrobi to automatycznie.",

                fileLines: "Liczby linii",
                newLines: "Od 1",
                oldLines: "Oryginalne",

                export: "Eksportuj plik",
                info: "{lines} linii zostanie wyeksportowanych."
            },
            export: "Eksportowanie pliku...",
            exportCon: "Rozpoczęto eksport plików."
        }
    },

    errors: {
        readerError: 'Bląd odczytywania pliku!',
    },
    smallDev: {
        header: "[WARN] Używasz małego urządzenia!",
        content: "Telefon ma ograniczone funkcję, ponieważ nie mieści się na ekranie. Za utrudnienia przepraszamy!",
        ok: "Rozumiem"
    } 
}