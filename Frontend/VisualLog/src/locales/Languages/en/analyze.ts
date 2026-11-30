export default {
    header: "Import file",
    dropHeader: "Drop file here...",

    subHeader: "Click here to select a file, or drag and drop it here.",

    fileInfo: {
        header: "--- File Info ---",

        name: "FILE NAME: ",
        uploaded: "UPLOADED: ",
        size: "FILE SIZE: ",
        type: "FILE TYPE: ",
        last: "LAST UPDATED: ",
        char: "CHARACTERS: ",

        accept: "Accept and analyze this file? [Y,N]",

        undefined: "[ERROR] Calculate failed!",
        accepted: "[INFO] Starts analyzing {fileName}...",
        decline: "[INFO] Returning to upload file..."
    },


    //second step (AnalyzeMain.tsx)

    lineClickedMenu: {
        text: "Line text",
        rawHTML: "Raw HTML"
    },

    rightSideMenu: {
        main: {
            header: "Main menu",

            btns: {
                select: "Select phrases",
                quick: "Quick stats",
                operators: "Advanced filters (operators)",
                filter: "Filters",
                inspector: "Line inspector",
                regex: "Regex phrases (for advanced)",
                incident: "Incidents analyzer",
                export: "Export file"
            }
        },
        logViewer: {
            analize: 'Analize',
            pin: 'Pin',
            unpin: "Unpin"
        },
        select: {
            header: "Select given phrases",

            errors: "Errors (error)",
            warn: "Warnings (warn)",
            info: "Informations (info)",
            success: "Successs (success)",
            debug: "Debug and Log",
            ips: "IP's (IPv4 and IPv6)",
            dates: "Dates (ISO formats)",

            customSelect: {
                header: "Custom phrases",
                inputPlaceholder: "Write a phrase to select it",
                selectedColor: "Selection color: ",
                btn: "Add to phrases"
            },

            toast: {
                added: "Phrase added",
                addedCon: "Phrase added succesfully.",
                remove: "Phrase removed",
                removeCon: "Phrase removed succesfully."
            }
        },
        quick: {
            header: 'Quick stats',

            stats: {
                errors: "Errors: ",
                warns: "Warnings: ",
                informations: "Informations: ",
                success: "Success: ",
                debug: "Debug: ",
                dates: "Timestamps: ",
                Ips: "IP protocols: "
            }
        },
        operators: {
            header: "Logical operators",

            yourComm: "Your command: ",
            cancel: "Cancel",
            apply: "Apply",
            clear: "Clear operators",

            addOp: {
                header: "Add logic operation",

                main: "Main operators",
                phrase: "Phrase operators",
                var: "Variables"
            },
            op: {
                main: {
                    AND: "AND",
                    OR: "OR",
                    NOT: "NOT (is not)"
                },
                phrase: {
                    CON: "CONTAINS",
                    EQU: "EQUALS",
                    START: "STARTS_WITH",
                    END: "ENDS_WITH",
                },
                var: {
                    line: "line (each line with text)"
                }
            },
            tuto: {
                header: "How to use operators? - simple tutorial",

                tuto1: "System will show lines containing x",
                tuto2: "The system will show lines containing hello world! (Parentheses are important!)",
                tuto3: "System will show each line that does not contain hello world!",
                tuto4: "The system will only show a line that equals exactly {err} network unreachable!",
                tuto5: "The system will only show lines that start with (warn) and (err)",
                tuto6: "The system will only show lines that do not have a network at the end"
            },
            toast: {
                success: "Filtered succesfully",
                successCon: "The text has been filtered succesfully.",
                error: "Error has occured",
                errorCon: "Text hasn't been filtered. Is the command valid?",
                clear: "Cleared succesfully",
                clearCon: "The text has been cleared succesfully"
            }
        },
        filter: {
            header: "Filter Lines",

            turn: "Turn On/Off filters",
            hide: "Hide",
            show: "Show",
            clear: "Clear all filters",

            filterLogsStatus: "Filter logs status",
            customFilters: "Custom filters",

            filterMenu: {
                header: 'Filter logs statuses',

                errors: "Errors",
                subErrors: 'Lines that includes "error" or "err" will be visible/hidden.',
                warns: "Warnings",
                subWarns: 'Lines that includes "warning" or "warn" will be visible/hidden.',
                infos: "Informations",
                subInfos: 'Lines that includes "info" or "information" will be visible/hidden.',
                success: "Success",
                subSuccess: 'Lines that includes "success" will be visible/hidden.',
                debug: "Debug",
                subDebug: 'Lines that includes "debug" will be visible/hidden.',
                times: "Times",
                subTimes: "Lines that includes imestamp will be visible/hidden.",
                ips: "IP protocols",
                subIps: "Lines that includes IPv4 and IPv6 will be visible/hidden.",
            },
            customfilterMenu: {
                header: "Własne filtry",

                label1: "Contains phrase",
                desc1: "When a line contains given phrase, it will be visibled/hided.",
                label2: "Equals to line",
                desc2: "When a line is the same as given phrase, it will be visibled/hided.",
                label3: "Line starts with",
                desc3: "When line starts with the same as given phrase, it will be visibled/hided.",
                label4: "Line ends with",
                desc4: "When line ends with the same as given phrase, it will be visibled/hided",

                placeholder: "Enter a phrase",

                strict: "Strict mode",
                moreThanOneInfo: "[INFO] If you want to write more than one phrase, separate phrases with ||| (three vertical lines)"
            },

            save: "Save changes",
            cancel: "Cancel",
            toast: {
                changed: "Filters changed",
                changeCon: "The filters has been changed.",
                clear: "Reset filters",
                clearCon: "Filters has been cleared and disabled."
            }
        },
        inspector: {
            header: "Line inspector",
            selectLinesHeader: "Select lines to inspect",
            selectManyHeader: "Select from index to index",
            buttons: {
                label: "Select by a number (index)",
                label2: "From",
                label3: "To",
                placeholder: '321',

                submit: "Save to table",
                inspect: "Inspect with AI",
                clear: "Clear table",
                copy: "Copy to clipboard",
            },
            tables: {
                headerIndex: "Selected indexes"
            },
            AI: {
                header: "AI answer"
            },
            infoAI: "AI doesn't work? ",
            clickHere: "CLICK HERE",
            infoAI2: ' to open google AI with logs analyze.',

            toast: {
                added: "Added line",
                addedMany: "Added lines",
                addedManyCon: "Lines has been added to inspector succesfully.",
                addedCon: "Line has been added to inspector succesfully.",
                empty: "Enter line number",
                emptyCon: "You don't included a line number or its invalid.",
                err: "Error",
                errCon: "Error has occured. Is the number or numbers valid?",

                clear: "Cleared",
                clearCon: "Cleared lines succesfully.",
                started: "Connecting...",
                startedCon: "Please wait, connecting to an AI model...",
                connectedAI: "Connected to AI",
                connectedAICon: "Getting informations...",
                errorAI: "Error has occured",
                errorAICon: "Failed to connect. Please use google AI (look at the bottom)",
                copied: "Copied lines to clipboard.",
                copiedCon: "Your inspect lines has been copied."
            }
        },
        regex: {
            header: "Regex phrases",
            enter: "Enter your regex phrase",
            filter: "Filter",
            clear: "Clear",
            err: "Translate error has occured. Is the regex valid?",
            toast: {
                failed: "Failed to translate regex",
                failedCon: "Is the regex valid?",
                filtered: "Filtered",
                filteredCon: "Filtered by regex",
                clear: "Cleared succesfully",
                clearCon: "Lines has been cleared.",
            }
        },
        incident: {
            header: "Incident analizer",

            summary: "Summary",
            detected: {
                ip: "Detected IP's (v6 and v4)",
                mac: "Detected MAC's adresses",
                emailsUser: "Detected emails and usernames",
                endpoints: "Detected HTTP endpoints",
                errors: "Detected HTTP errors",
                secret: "Detected tokens",
                linux: "Detected linux and mac files",
                windows: "Detected windows files",
                time: "Detected timestamps",
                status: "Detected statuses"
            },
            table: {
                line: "Line",
                content: "Content",
                count: "Count"
            },
            toast: {
                header: "Copied to the clipboard",
                text: "The text has been copied to the clipboard.",
                added: "Pinned line",
                addedCon: "Line has been pinned. Open Incident menu for summary information.",
                unpinned: "Line unpinned",
                unpinnedCon: "Line has been unpined.",
                whiteAdd: "Added to whitelist",
                whiteAddCon: "The phrase will be ignored.",
                exists: "Already exists.",
                existsCon: "Written phrase already exists in the table.",
                addSum: "Added summary",
                addSumCon: "Custom summary has been added to table.",
                empty: "Some inputs are empty",
                emptyCon: "All inputs needs values.",
                export: "Eksporting incidents",
                exportCon: "Started downloading file."
            },
            whitelist: {
                header: 'Ignored phrases',

                addPhrase: "Add phrase",
                addPhraseEx: "Hello, world!",

                save: "Add"
            },
            addOwn: {
                header: "Add your own summary (advanced)",

                name: "Summary name",
                placeholder: "e.g. lines with corp. name",

                regex: "Summary regex",
                placeholder2: 'e.g. ^[+-]?\d+$',

                cs: "Case sensitivity",

                table: {
                    name: "Name",
                    regex: "Regex",
                    cs: "Sensitivy",
                    act: "Actions"
                },

                save: "Add"
            },
            export: {
                header: "Export pinned incidents",

                selectFile: "Select file type",
                chosen: "Chosen file type: ",

                export: "Export incidents"
            }
        },
        export: {
            header: "Export file",
            settings: {
                type: "Select file type",
                txt: "Text file (.txt)",
                html: "HTML file (.html)",
                md: "Markdown file (.md)",
                json: "JSON file (.json)",
                csv: "CSV file (.csv)",

                name: "Enter exported file name",
                placeholder: "my_logs",
                advice: "You don't need to enter file format (e.g. .html .txt) program do this automaticly.",

                fileLines: "File lines numbers",
                newLines: "From 1",
                oldLines: "Original",

                export: "Export file",
                info: "{lines} lines will be exported."
            },
            export: "Exporting file...",
            exportCon: "Started export file."
        }
    },

    errors: {
        readerError: 'Reader error has occured!',
    },
    smallDev: {
        header: "[WARN] You are using small device!",
        content: "CellPhones has a limited functions, because it doesn't fit elements. Sorry about that!",
        ok: "Alright"
    } 
}