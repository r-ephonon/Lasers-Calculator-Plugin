document.addEventListener('DOMContentLoaded', function () {
                (() => {

                    const calcLauncher = document.querySelector("[data-calc-launcher]");
                    const calcShell = document.querySelector("[data-calc-shell]");
                    const calcDrawer = document.querySelector("[data-calc-drawer]");
                    const calcBackdrop = document.querySelector("[data-calc-backdrop]");
                    const calcClose = document.querySelector("[data-calc-close]");
                    const calcToolButtons = Array.from(document.querySelectorAll("[data-calc-tool-button]"));
                    const calcPreview = document.querySelector(".calc-drawer__preview");
                    const calcPreviewTitle = document.querySelector("[data-calc-preview-title]");
                    const calcPreviewDescription = document.querySelector("[data-calc-preview-description]");
                    const calcPreviewGrid = document.querySelector(".calc-drawer__preview-grid");
                    const calcPreviewInputs = document.querySelector("[data-calc-preview-inputs]");
                    const calcPreviewOutput = document.querySelector("[data-calc-preview-output]");
                    const calcPreviewUsage = document.querySelector("[data-calc-preview-usage]");
                    const calcPreviewNote = document.querySelector(".calc-drawer__preview-note");
                    const currentButton = document.querySelector('[data-calc-button]')
                    let calcLineDemo = null;
                    let calcLineDistanceInput = null;
                    let calcLineDistanceValue = null;
                    let calcLineAngleSelect = null;
                    let calcLineAngleLabel = null;
                    let calcLineOutput = null;
                    let calcLineBeam = null;
                    let calcLineRangeShell = null;
                    let calcHideTimer = null;
                    let calcLastFocused = null;







                    const lang = document.documentElement.lang;

                    const distanceText = lang === "de-DE" ? "Abstand" : "Distance";
                    const AngleText = lang === "de-DE" ? "Winkel" : "Angle";
                    const LinelengthText = lang === "de-DE" ? "Linienlänge" : "Line length";
                    const calcDefaultNoteText = lang === "de-DE" ? "Globaler Einstieg fuer technische Hilfstools.Die eigentliche Rechnerlogik   koennen wir im naechsten Schritt direkt in dieses Panel oder in eine Detailansicht laden." : "Global entry point for technical tools. The actual calculator logic can be loaded into this panel or into a detailed view in the next step.";



                    const calcDefaultNote =
                        "Globaler Einstieg fuer technische Hilfstools. Die eigentliche Rechnerlogik koennen wir im naechsten Schritt direkt in dieses Panel oder in eine Detailansicht laden.";
                    const calcLineNote = lang === "de-DE" ?
                        "Vereinfachter Prototyp des Original-Tools mit Live-Berechnung, damit wir Optik und Bedienlogik direkt im Drawer testen koennen." : "Simplified prototype of the original tool with live calculations, enabling us to test the UI and interaction behavior directly in the drawer.";

                    const createCalcLineDemo = () => {
                        if (!(calcPreview instanceof HTMLElement) || !(calcPreviewNote instanceof HTMLElement)) return;

                        const stage = document.createElement("div");
                        stage.className = "calc-line-demo";
                        stage.innerHTML = `
                                        <div class="calc-line-demo__layout">
                                            <div class="calc-line-demo__controls">
                                            <div class="calc-line-demo__row">
                                                <p class="calc-line-demo__label" id="calc-line-demo-distance-label">${distanceText}</p>
                                                <div class="calc-line-demo__range" data-calc-line-range-shell>
                                                <div class="calc-line-demo__range-meta">
                                                    <span class="calc-line-demo__range-bubble" data-calc-line-distance-value>1 m</span>
                                                    <span class="calc-line-demo__range-max">10 m</span>
                                                </div>
                                                <input
                                                    class="calc-line-demo__slider"
                                                    type="range"
                                                    min="0"
                                                    max="10"
                                                    step="0.1"
                                                    value="1"
                                                    aria-labelledby="calc-line-demo-distance-label"
                                                    data-calc-line-distance
                                                >
                                                <div class="calc-line-demo__ticks" aria-hidden="true">
                                                    <span>0</span>
                                                    <span>1</span>
                                                    <span>2</span>
                                                    <span>3</span>
                                                    <span>4</span>
                                                    <span>5</span>
                                                    <span>6</span>
                                                    <span>7</span>
                                                    <span>8</span>
                                                    <span>9</span>
                                                    <span>10</span>
                                                </div>
                                                </div>
                                            </div>

                                            <div class="calc-line-demo__row">
                                                <label class="calc-line-demo__label" for="calc-line-demo-angle">${AngleText}</label>
                                                <select class="calc-line-demo__select" id="calc-line-demo-angle" data-calc-line-angle>
                                                <option value="5">5&deg;</option>
                                                <option value="10">10&deg;</option>
                                                <option value="20">20&deg;</option>
                                                <option value="30">30&deg;</option>
                                                <option value="35">35&deg;</option>
                                                <option value="45" selected>45&deg;</option>
                                                <option value="60">60&deg;</option>
                                                <option value="90">90&deg;</option>
                                                <option value="110">110&deg;</option>
                                                <option value="120">120&deg;</option>
                                                </select>
                                            </div>

                                            <div class="calc-line-demo__row calc-line-demo__row--output">
                                                <span class="calc-line-demo__label">${LinelengthText}</span>
                                                <strong class="calc-line-demo__output" data-calc-line-output>0.83 m</strong>
                                            </div>
                                            </div>

                                            <div class="calc-line-demo__visual">
                                            <div class="calc-line-demo__frame">
                                                <span class="calc-line-demo__angle" data-calc-line-angle-label>45&deg;</span>
                                                <div class="calc-line-demo__projector" aria-hidden="true">
                                                <span class="calc-line-demo__projector-top"></span>
                                                <span class="calc-line-demo__projector-body"></span>
                                                <span class="calc-line-demo__projector-nozzle"></span>
                                                </div>
                                                <div class="calc-line-demo__beam" data-calc-line-beam></div>
                                            </div>
                                            </div>
                                        </div>
                                        `;

                        calcPreviewNote.before(stage);

                        calcLineDemo = stage;
                        calcLineDistanceInput = stage.querySelector("[data-calc-line-distance]");
                        calcLineDistanceValue = stage.querySelector("[data-calc-line-distance-value]");
                        calcLineAngleSelect = stage.querySelector("[data-calc-line-angle]");
                        calcLineAngleLabel = stage.querySelector("[data-calc-line-angle-label]");
                        calcLineOutput = stage.querySelector("[data-calc-line-output]");
                        calcLineBeam = stage.querySelector("[data-calc-line-beam]");
                        calcLineRangeShell = stage.querySelector("[data-calc-line-range-shell]");
                    };

                    const formatCalcDistance = (value) => {
                        const rounded = Number(value);
                        if (!Number.isFinite(rounded)) return "0 m";
                        return Number.isInteger(rounded) ? `${rounded.toFixed(0)} m` : `${rounded.toFixed(1)} m`;
                    };

                    const formatCalcLength = (value) => `${value.toFixed(2)} m`;

                    const updateCalcLineDemo = () => {
                        if (
                            !(calcLineDistanceInput instanceof HTMLInputElement) ||
                            !(calcLineAngleSelect instanceof HTMLSelectElement) ||
                            !(calcLineDistanceValue instanceof HTMLElement) ||
                            !(calcLineAngleLabel instanceof HTMLElement) ||
                            !(calcLineOutput instanceof HTMLElement) ||
                            !(calcLineBeam instanceof HTMLElement) ||
                            !(calcLineRangeShell instanceof HTMLElement)
                        ) {
                            return;
                        }

                        const distance = Number(calcLineDistanceInput.value);
                        const angle = Number(calcLineAngleSelect.value);
                        const min = Number(calcLineDistanceInput.min) || 0;
                        const max = Number(calcLineDistanceInput.max) || 10;
                        const progress = max > min ? ((distance - min) / (max - min)) * 100 : 0;
                        const lineLength = 2 * distance * Math.tan((angle * Math.PI) / 360);
                        const beamWidth = Math.max(18, Math.min(88, 18 + angle * 0.52));

                        calcLineDistanceValue.textContent = formatCalcDistance(distance);
                        calcLineAngleLabel.innerHTML = `${angle}&deg;`;
                        calcLineOutput.textContent = formatCalcLength(lineLength);
                        calcLineBeam.style.setProperty("--calc-beam-width", `${beamWidth}%`);
                        calcLineRangeShell.style.setProperty("--calc-progress", `${progress}%`);
                    };

                    createCalcLineDemo();

                    calcLineDistanceInput?.addEventListener("input", updateCalcLineDemo);
                    calcLineAngleSelect?.addEventListener("change", updateCalcLineDemo);
                    updateCalcLineDemo();

                    const isCalcDrawerOpen = () =>
                        calcShell instanceof HTMLElement &&
                        !calcShell.hidden &&
                        calcShell.dataset.open === "true";

                    const syncCalcPreview = (button) => {

                        const section1 = document.querySelector('#section1');
                        const section2 = document.querySelector('#section2');

                        if (button.dataset.calcTitle == "Linienlänge berechnen" || button.dataset.calcTitle == "Calculate line length") {
                            section1.classList.remove('d-none');
                            section2.classList.add('d-none');
                        } else {
                            section1.classList.add('d-none');
                            section2.classList.remove('d-none');
                        }

                        if (!(button instanceof HTMLElement)) return;

                        calcToolButtons.forEach((item) => {
                            const isActive = item === button;
                            item.classList.toggle("is-active", isActive);
                            item.setAttribute("aria-pressed", isActive ? "true" : "false");
                        });

                        if (calcPreviewTitle) calcPreviewTitle.textContent = button.dataset.calcTitle ?? "";
                        if (calcPreviewDescription) calcPreviewDescription.textContent = button.dataset.calcDescription ?? "";
                        if (calcPreviewInputs) calcPreviewInputs.textContent = button.dataset.calcInputs ?? "";
                        if (calcPreviewOutput) calcPreviewOutput.textContent = button.dataset.calcOutput ?? "";
                        if (calcPreviewUsage) calcPreviewUsage.textContent = button.dataset.calcUsage ?? "";

                        const isLineDemo = button.dataset.calcTitle === "Linienlänge berechnen";

                        calcPreview?.classList.toggle("is-line-demo", isLineDemo);

                        if (calcPreviewGrid instanceof HTMLElement) {
                            calcPreviewGrid.hidden = isLineDemo;
                        }

                        if (calcLineDemo instanceof HTMLElement) {
                            if (isLineDemo) updateCalcLineDemo();
                        }

                        if (calcPreviewNote instanceof HTMLElement) {
                            calcPreviewNote.textContent = isLineDemo ? calcLineNote : calcDefaultNoteText;
                        }
                    };

                    const openCalcDrawer = () => {
                        if (
                            !(calcShell instanceof HTMLElement) ||
                            !(calcDrawer instanceof HTMLElement) ||
                            !(calcLauncher instanceof HTMLElement)
                        ) {
                            return;
                        }

                        if (typeof calcHideTimer === "number") {
                            window.clearTimeout(calcHideTimer);
                            calcHideTimer = null;
                        }

                        calcLastFocused =
                            document.activeElement instanceof HTMLElement ? document.activeElement : calcLauncher;
                        calcShell.hidden = false;
                        calcShell.dataset.open = "false";
                        calcDrawer.setAttribute("aria-hidden", "false");
                        calcLauncher.setAttribute("aria-expanded", "true");
                        document.body.classList.add("calc-drawer-open");

                        window.requestAnimationFrame(() => {
                            calcShell.dataset.open = "true";

                        });

                        window.setTimeout(() => {
                            const target =
                                calcToolButtons.find((button) => button.classList.contains("is-active")) ??
                                calcClose ??
                                calcDrawer;

                            if (target instanceof HTMLElement) {
                                target.focus();
                            }
                        }, 40);
                    };

                    const closeCalcDrawer = ({ restoreFocus = true } = {}) => {
                        if (!(calcShell instanceof HTMLElement) || !(calcDrawer instanceof HTMLElement)) return;
                        if (calcShell.hidden && calcShell.dataset.open !== "true") return;

                        if (typeof calcHideTimer === "number") {
                            window.clearTimeout(calcHideTimer);
                        }

                        calcShell.dataset.open = "false";
                        calcDrawer.setAttribute("aria-hidden", "true");
                        calcLauncher?.setAttribute("aria-expanded", "false");
                        document.body.classList.remove("calc-drawer-open");

                        calcHideTimer = window.setTimeout(() => {
                            calcShell.hidden = true;
                            calcHideTimer = null;
                        }, 260);

                        if (restoreFocus && calcLastFocused instanceof HTMLElement) {
                            calcLastFocused.focus();
                        }
                    };

                    const getCalcFocusableElements = () => {
                        if (!(calcShell instanceof HTMLElement)) return [];

                        return Array.from(
                            calcShell.querySelectorAll(
                                'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                            )
                        ).filter(
                            (element) =>
                                element instanceof HTMLElement &&
                                element.offsetParent !== null &&
                                element.tabIndex >= 0
                        );
                    };

                    if (calcToolButtons.length) {
                        syncCalcPreview(calcToolButtons[0]);

                        calcToolButtons.forEach((button) => {
                            button.addEventListener("click", () => {
                                syncCalcPreview(button);
                            });
                        });
                    }

                    calcLauncher?.addEventListener("click", () => {
                        if (isCalcDrawerOpen()) {
                            closeCalcDrawer();
                        } else {
                            openCalcDrawer();
                        }
                    });

                    calcClose?.addEventListener("click", () => {
                        closeCalcDrawer();
                    });

                    calcBackdrop?.addEventListener("click", () => {
                        closeCalcDrawer();
                    });

                    document.addEventListener("keydown", (event) => {
                        if (!isCalcDrawerOpen()) return;

                        if (event.key === "Escape") {
                            event.preventDefault();
                            closeCalcDrawer();
                            return;
                        }

                        if (event.key !== "Tab") return;

                        const focusable = getCalcFocusableElements();
                        if (!focusable.length) return;

                        const first = focusable[0];
                        const last = focusable[focusable.length - 1];
                        const activeElement = document.activeElement;

                        if (event.shiftKey && activeElement === first) {
                            event.preventDefault();
                            last.focus();
                            return;
                        }

                        if (!event.shiftKey && activeElement === last) {
                            event.preventDefault();
                            first.focus();
                        }
                    });





                })();

            });