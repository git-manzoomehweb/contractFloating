// datePicker setting
if (typeof datepickerSetting === "undefined") {
    var datepickerSetting = {
        dateProvider: "basisCalendar",
        displayNote: false,
        culture: "fa",
        secondCulture: "en",
        lid: 1,
        todayButton: true,
        type: "click",
        mode: "desktop",
        // disabledPrevButton: true,
        style: "https://basispanel.ir/asset/css/datepicker-style.css",
    }
}
// timePicker setting
if (typeof timepickerSetting === "undefined") {
    var timepickerSetting = {
        okLabel: "تایید",
        cancelLabel: "انصراف",
        amLabel: "ق.ظ",
        pmLabel: "ب.ظ",
        clockType: "24h",
    }
}

//  buyer type 
const selectBuyerType = async (element, show, hide, mid) => {
    try {
        await
            element.querySelector("input[type=radio]").checked;
        element.closest(".form-body-content").querySelector(".mid").value = mid;
        element.closest(".form-body-content").querySelector(`.buyer-${show}`).classList.remove(
            "unvisible");
        element.closest(".form-body-content").querySelector(`.buyer-${hide}`).classList.add(
            "unvisible");
        element.closest(".form-body-content").querySelector(`.buyer-${show}`).classList.add(
            "selected-buyer");
        element.closest(".form-body-content").querySelector(`.buyer-${hide}`).classList.remove(
            "selected-buyer");
        element.closest(".form-body-content").querySelector(`.buyer-${show}`).querySelectorAll(
            "input").forEach(e => {
                if (!e.readOnly && (e.getAttribute("data-name") !== null)) {
                    e.setAttribute("name", e.dataset.name)
                };
            });
        element.closest(".form-body-content").querySelector(`.buyer-${hide}`).querySelectorAll(
            "input").forEach(e => {
                if (!e.readOnly && (e.getAttribute("data-name") !== null)) {
                    e.setAttribute("name", '')
                };
                if (e.classList.contains("invalid-data")) {
                    e.classList.remove("invalid-data");

                };
            });
        element.closest(".form-body-content").querySelector(`.buyer-${hide}`).querySelectorAll(
            ".check-empty").forEach(e => {
                if (e.value !== "-") {
                    e.value = ""
                }
            });
        if (element.closest(".form-body-content").querySelector(".validate-alert")) {
            element.closest(".form-body-content").querySelector(".validate-alert").remove();
        };

        if (show == 'passenger') {
            // element.closest(".form-body-content").querySelector(".action-link").classList
            //     .remove(
            //         "unvisible");

        } else {
            // element.closest(".form-body-content").querySelector(".action-link").classList.add(
            //     "unvisible");
            element.closest(".form-body-content").querySelector(".buyer-agency-content")
                .innerHTML =
                "";

        }

    } catch (err) {
        console.error('selectBuyerType=' + err.lineNumber + ',' + err.message);
    }
}
// hide drop items
document.addEventListener('click', function (event) {
    if (!event.target.closest('.has-drop-item input,.has-drop-item .drop-item')) {
        document.querySelectorAll(".drop-item").forEach(e => e.classList.remove(
            "drop-item-toggle"));
    }
    if (!event.target.closest('.icon')) {
        document.querySelectorAll(".iconsDetail").forEach(e => e.classList.add(
            "unvisible"));
    }
    if (!event.target.closest('.has-drop-item input,.has-drop-item .drop-item,.date-switch-btns,.date-submit-btn')) {
        document.querySelectorAll(".drop-date-item").forEach(e => e.classList.remove(
            "drop-item-toggle"));
    }
})
// toggle drop items
const toggleDropItem = async (element, type) => {
    try {
        if (element.closest("fieldset")) {
            element.closest("fieldset").querySelectorAll(".drop-item").forEach(e => {
                e.classList.remove("drop-item-toggle");
            })
        }


        if (element.closest(".birthday-container") || element.closest(".passportexpiration-container")) {
            element.value = "";
            element.closest("fieldset").querySelectorAll(".drop-date-item").forEach(e => {
                e.classList.remove("drop-item-toggle");
            })
        }

        if (element.closest(".date-items")) {
            element.closest(".data-answer-container").querySelector(".date-ranger-container").querySelectorAll(".drop-item").forEach(e => {
                e.classList.remove("drop-item-toggle");
            })

        }
        if (type) {
            element.closest(".data-body-container").querySelector(`.${type}`).querySelectorAll("li").forEach(e => {
                e.classList.remove("unvisible")
            })
            element.closest(".data-body-container").querySelector(`.${type}`).classList
                .toggle(
                    "drop-item-toggle");
        } else {
            element.closest(".data-body-container").querySelector(".drop-item").classList
                .toggle(
                    "drop-item-toggle");
        }

    } catch (err) {
        console.error('toggleDropItem=' + err.lineNumber + ',' + err.message);
    }
}
// toggle date drop items
const selectDatePicker = async (element, show, hide) => {
    try {
        element.closest(".data-body-container").querySelector(".date-switch-btns").querySelectorAll("button").forEach(e => {
            e.classList.remove("active-switch-btn")
        })
        element.closest(".data-body-container").querySelector(`.${show}`).classList.remove("unvisible");
        element.closest(".data-body-container").querySelector(`.${hide}`).classList.add("unvisible");
        element.classList.add("active-switch-btn")
        element.closest(".data-body-container").querySelector(".date-ranger-day").dataset.type = show;
    } catch (err) {
        console.error('selectDatePicker=' + err.lineNumber + ',' + err.message);
    }
}
// select drop items
const selectDropItem = (element, item1, item2) => {
    try {
        if (item1) {
            if (item2) {
                item2 = item2
            } else {
                item2 = element.closest(".data-body-container").querySelector(".date-ranger-day").dataset.type;
            }

            element.closest(".data-body-container").querySelector(`.${item2}`).querySelector(`.${item1}`).value = element
                .innerText;
            element.closest(".data-body-container").querySelector(`.${item2}`).querySelector(`.${item1}`).dataset.id = element.dataset.id;


            element.closest(".data-answer-container").querySelector(".date-ranger-container").querySelectorAll(".drop-item").forEach(e => {
                e.classList.remove("drop-item-toggle");
            })


        } else {
            if (element.dataset.type) {
                if (element.dataset.type == "currency") {
                    element.closest(".data-body-container").querySelector(".currency-title").value = element.innerText;
                    element.closest(".data-body-container").querySelector(".currency-unit").value = element.dataset.id;
                } else if (element.dataset.type == "self") {
                    const dataBodyContainer = element.closest(".data-body-container");
                    if (dataBodyContainer) {
                        const dataIdElement = dataBodyContainer.querySelector(".data-id");
                        if (dataIdElement) {
                            dataIdElement.value = element.innerText;
                        }
                    }
                    element.closest(".data-body-container").querySelector(".readonly-data").value = element.innerText;
                } else if (element.dataset.type == "countryCode") {
                    element.closest(".data-body-container").querySelector(".countryCode").value = element.dataset.id;
                }

            } else {

                element.closest(".data-body-container").querySelector(".data-input").value = element
                    .innerText;
                if (element.closest(".data-body-container").querySelector(".data-id")) {
                    element.closest(".data-body-container").querySelector(".data-id").value = element
                        .dataset.id;
                }
                if (element.closest(".data-answer-container").querySelector(".data-image")) {
                    element.closest(".data-answer-container").querySelector(".data-image").value = element
                        .dataset.image;
                }
            }

            element.closest(".data-body-container").querySelector(".drop-item").classList.remove(
                "drop-item-toggle");
            if (element.closest(".data-body-container").querySelector(".data-input").classList.contains("routename")) {
                if (element.dataset.id == 0) {
                    element.closest(".transfer").querySelector(".transfer-data-container").classList.add("unvisible");
                    element.setAttribute("name", "");
                    element.closest(".transfer").querySelectorAll("input").forEach(e => {
                        if (e.getAttribute("data-name")) {
                            e.setAttribute("name", "");
                        }
                        if (e.classList.contains("invalid-data")) {
                            e.classList.remove("invalid-data");
                        }
                        if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                            e.classList.remove("is-required");
                        }

                    });
                    element.closest(".transfer").querySelectorAll(".check-date-picker").forEach(e => {
                        e.classList.remove("date-picker-content")
                    })
                    element.closest(".transfer").querySelectorAll(".check-time-picker").forEach(e => {
                        e.classList.remove("data-timepicker-container")
                    })
                } else {

                    element.closest(".transfer").querySelector(".transfer-data-container").classList.remove("unvisible");
                    element.setAttribute("name", element.getAttribute("data-name"));
                    element.closest(".transfer").querySelectorAll("input").forEach(e => {
                        if (e.getAttribute("data-name")) {
                            e.setAttribute("name", e.getAttribute("data-name"));
                        }
                        if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                            e.classList.add("is-required");
                        }


                    });
                    element.closest(".transfer").querySelectorAll(".check-date-picker").forEach(e => {
                        e.classList.add("date-picker-content")

                    })
                    element.closest(".transfer").querySelectorAll(".check-time-picker").forEach(e => {
                        e.classList.add("data-timepicker-container")
                    })




                    if (element.dataset.id == 1) {
                        element.closest(".transfer").querySelector(".transfer-departure-container").classList.remove("unvisible");
                        element.closest(".transfer").querySelector(".transfer-return-container").classList.add("unvisible");
                        element.closest(".transfer").querySelector(".transfer-return-container").querySelectorAll("input").forEach(e => {
                            if (e.getAttribute("data-name")) {
                                e.setAttribute("name", "");
                            }
                            if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                                e.classList.remove("is-required");
                            }
                        });
                        element.closest(".transfer").querySelector(".transfer-return-container").querySelectorAll(".check-date-picker").forEach(e => {
                            e.classList.remove("date-picker-content")

                        })
                        element.closest(".transfer").querySelector(".transfer-return-container").querySelectorAll(".check-time-picker").forEach(e => {
                            e.classList.remove("data-timepicker-container")
                        })
                    } else if (element.dataset.id == 2) {
                        element.closest(".transfer").querySelector(".transfer-departure-container").classList.add("unvisible");
                        element.closest(".transfer").querySelector(".transfer-return-container").classList.remove("unvisible");
                        element.closest(".transfer").querySelector(".transfer-departure-container").querySelectorAll("input").forEach(e => {
                            if (e.getAttribute("data-name")) {
                                e.setAttribute("name", "");
                            }
                            if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                                e.classList.remove("is-required");
                            }
                        });
                        element.closest(".transfer").querySelector(".transfer-departure-container").querySelectorAll(".check-date-picker").forEach(e => {
                            e.classList.remove("date-picker-content")

                        })
                        element.closest(".transfer").querySelector(".transfer-departure-container").querySelectorAll(".check-time-picker").forEach(e => {
                            e.classList.remove("data-timepicker-container")
                        })
                    } else if (element.dataset.id == 3) {
                        element.closest(".transfer").querySelector(".transfer-departure-container").classList.remove("unvisible");
                        element.closest(".transfer").querySelector(".transfer-return-container").classList.remove("unvisible");
                    }
                }
            }

            if (element.closest(".data-body-container").querySelector(".data-input").classList.contains("transfer_name")) {
                if (element.dataset.id == 1) {
                    element.closest(".transfer").querySelector(".transfercount").removeAttribute("disabled");
                    element.closest(".transfer").querySelector(".transfercount").setAttribute("name", element.closest(".transfer").querySelector(".transfercount").getAttribute("data-name"));
                    element.closest(".transfer").querySelector(".transfercount").classList.add("is-required");
                } else {
                    element.closest(".transfer").querySelector(".transfercount").setAttribute("disabled", true);
                    element.closest(".transfer").querySelector(".transfercount").setAttribute("name", "");
                    element.closest(".transfer").querySelector(".transfercount").classList.remove("is-required");
                    if (element.closest(".transfer").querySelector(".transfercount").classList.contains("invalid-data")) {
                        element.closest(".transfer").querySelector(".transfercount").classList.remove("invalid-data")
                    }
                }

            }
        }

        if (element.closest(".data-body-container").classList.contains("nationality-content")) {

            const selectedProductId = document.querySelector(".selected-product").getAttribute("id");
            const validIds = ["251", "139", "250"];
            if (element.dataset.id == 1002236) {
                element.closest(".fieldset-body-container").querySelector(".nationalcode").classList
                    .add("is-required");
                element.closest(".fieldset-body-container").querySelector(".nationalcode")
                    .removeAttribute("disabled");
                element.closest(".fieldset-body-container").querySelector(".nationalcode").closest(
                    ".data-body-container").classList.remove("disabled-data-body");
                element.closest(".fieldset-body-container").querySelector(".nationalcode").value =
                    "";

                if (validIds.includes(selectedProductId)) {
                    // element.closest(".fieldset-body-container").querySelector(".passportcode").classList
                    //     .remove("is-required");
                    // element.closest(".fieldset-body-container").querySelector(".passportexpiration").classList
                    //     .remove("is-required");
                    // element.closest(".fieldset-body-container").querySelector(".passportcode").classList
                    //     .add("check-empty");
                    // element.closest(".fieldset-body-container").querySelector(".passportexpiration").classList
                    //     .add("check-empty");

                    element.closest(".fieldset-body-container").querySelector(".passportcode").value = "-";
                    element.closest(".fieldset-body-container").querySelector(".passportexpiration").value = "-";
                    element.closest(".fieldset-body-container").querySelector(".passportcode").classList.remove("invalid-data");
                    element.closest(".fieldset-body-container").querySelector(".passportexpiration").classList.remove("invalid-data");

                }

            } else {
                element.closest(".fieldset-body-container").querySelector(".nationalcode").classList
                    .remove("is-required");
                element.closest(".fieldset-body-container").querySelector(".nationalcode").value =
                    "-";
                element.closest(".fieldset-body-container").querySelector(".nationalcode").classList
                    .remove("invalid-data");
                element.closest(".fieldset-body-container").querySelector(".nationalcode")
                    .setAttribute("disabled", true);
                element.closest(".fieldset-body-container").querySelector(".nationalcode").closest(
                    ".data-body-container").classList.add("disabled-data-body");
                if (validIds.includes(selectedProductId)) {
                    // element.closest(".fieldset-body-container").querySelector(".passportcode").classList
                    //     .add("is-required");
                    // element.closest(".fieldset-body-container").querySelector(".passportexpiration").classList
                    //     .add("is-required");
                    // element.closest(".fieldset-body-container").querySelector(".passportcode").classList
                    //     .remove("check-empty");
                    // element.closest(".fieldset-body-container").querySelector(".passportexpiration").classList
                    //     .remove("check-empty");
                    element.closest(".fieldset-body-container").querySelector(".passportcode").value = "";
                    element.closest(".fieldset-body-container").querySelector(".passportexpiration").value = "";;
                }
            }
        }
        if (element.dataset.star) {
            element.closest(".fieldset-data-container").querySelector(".star").value = element.dataset.star;
        }
        if (element.closest(".data-body-container").querySelector(".airlineimage")) {
            element.closest(".data-body-container").querySelector(".airlineimage").classList.add("OnRendered-airlineImage")
            $bc.setSource(`db.airlinesImage`, [{
                "id": element.dataset.id,
                "run": true
            }]);
        }
    } catch (err) {
        console.error('selectDropItem=' + err.lineNumber + ',' + err.message);
    }

}
// select drop items(loaded)
const toggleDropItemByLoad = (element, parent, method, url) => {
    try {

        if (element.dataset.load == 0) {
            if (url) {
                element.closest(".data-body-container").querySelector(".data-loading").classList.remove(
                    "unvisible");
                let xhr = new XMLHttpRequest();
                xhr.open(method, url);
                xhr.send();
                xhr.onload = function () {
                    if (xhr.status != 200) {
                        console.log(`Error ${xhr.status}: ${xhr.statusText}`);
                    } else {
                        element.closest(".data-body-container").querySelector(".drop-item")
                            .innerHTML =
                            xhr.response;
                        element.closest(".data-body-container").querySelector(".drop-item")
                            .classList
                            .add("drop-item-toggle");
                        element.closest(".data-body-container").querySelector(".data-loading")
                            .classList
                            .add("unvisible");
                        element.dataset.load = 1;
                    }
                };
            } else {
                $bc.setSource(`cms.${method}`, true);
                element.closest(".form-body-content").querySelectorAll(`.${parent}`).forEach(e => {
                    e.closest(".data-body-container").querySelectorAll(".data-input").forEach(ie => {
                        if (ie.dataset.load) {
                            ie.dataset.load = 1;
                        }
                    })
                })
                element.closest(".data-body-container").querySelector(".drop-item")
                    .classList
                    .add("drop-item-toggle");

            }


        } else {
            toggleDropItem(element, `${parent}`);
        }
    } catch (err) {
        console.error('toggleDropItemByLoad=' + err.lineNumber + ',' + err.message);
    }
}
// render country code
async function OnRenderedCountryCode() {

    document.querySelector(".form-body-content.buyer").querySelectorAll(".country-list").forEach(e => {
        if (!e.querySelectorAll("li")[0]) {
            e.innerHTML = document.querySelector(".OnRenderedCountryCode").innerHTML;
        }
    });
}
// select drop items(loaded)
const selectDropItemByLoad = (element, method, url, type, div) => {
    try {
        document.querySelector(`.${div}`).innerHTML =
            `<div id="loading" class="loading-wrapper"><div class="loading-basispanel"><div class="loading-part1"></div><div class="loading-part2"></div><div class="loading-part3"></div><div class="loading-part4"></div></div></div>`;
        selectDropItem(element);
        let xhr = new XMLHttpRequest();
        xhr.open(method, url);
        if (type == 'agency') {
            let data = `id=${element.querySelector(".id").value}`;
            xhr.send(data);
        }
        xhr.onload = function () {
            if (xhr.status != 200) {
                console.log(`Error ${xhr.status}: ${xhr.statusText}`);
            } else {
                document.querySelector(`.${div}`).innerHTML = xhr.response;
            }
        };
    } catch (err) {
        console.error('selectDropItemByLoad=' + err.lineNumber + ',' + err.message);
    }
}
//  update nav step
const updateStep = (element) => {
    try {
        document.querySelector(`.form-body-content.${element.dataset.stepHide}`).classList.add(
            "unvisible");
        document.querySelector(`.form-body-content.${element.dataset.stepShow}`).classList.remove(
            "unvisible");
        document.querySelector(`.step-content.${element.dataset.stepHide}`).classList.remove(
            "active-step");
        document.querySelector(`.step-content.${element.dataset.stepShow}`).classList.add(
            "active-step");
        document.querySelector(".data-body-btn.prev").dataset.stepShow = element.dataset.stepHide;
        document.querySelector(".data-body-btn.prev").dataset.stepHide = element.dataset.stepShow;
    } catch (err) {
        console.error('updateStep=' + err.lineNumber + ',' + err.message);
    }
}
//  cancel step
const cancelStep = async (element) => {
    try {
        await localStorage.removeItem(`contractFloating_${element.dataset.step}`);
        clearData(element.dataset.step);

        if (element.dataset.step == "summary") {
            localStorage.removeItem(`contractFloating_buyer`);
            localStorage.removeItem(`contractFloating_product`);
            localStorage.removeItem(`contractFloating_passenger`);
            backToList('', 'product', 'buyer');
            clearData('buyer'); clearData('product'); clearData('passenger');

        }
        if (element.dataset.step == "buyer") {
            document.querySelector(".buyer-agency-content")
                .innerHTML =
                "";

        }
        if (element.dataset.step == "upload-doc") {
            document.querySelector(`.form-body-content.${element.dataset.step}`).querySelectorAll(".upload-item").forEach(e => {
                if (e.dataset.index > 1) {
                    e.remove();
                }
                e.querySelector(".upload-response").innerHTML = "";
                e.querySelector("#output").setAttribute("src", "");
                if (!e.querySelector("#output").classList.contains("unvisible")) {
                    e.querySelector("#output").classList.add("unvisible");
                }
                e.style.borderColor = "var(--light-lightblue)"
            })


        }
        const elementsCanceled = document.querySelectorAll(".form-body-content:not(.unvisible)");
        if (window.innerWidth < 1024 && elementsCanceled.length > 0) {
            elementsCanceled[0].scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    } catch (err) {
        console.error('cancelStep=' + err.lineNumber + ',' + err.message);
    }
}
//  clear data
const clearData = (element) => {
    try {
        document.querySelector(`.form-body-content.${element}`).querySelectorAll(
            "input").forEach(e => {
                if (!e.readOnly) {
                    if (e.value !== "-") {
                        if (!e.classList.contains("countryCode") && !e.classList.contains("hidden-data")) {
                            e.value = ''
                        }

                    }

                } else {

                    if (e.classList.contains("date-picker-input") || e.classList.contains("timepicker-ui-input") || e.classList.contains("readonly-data")) {
                        e.value = ''
                    }
                }
                if (e.classList.contains("invalid-data")) {
                    e.classList.remove("invalid-data");
                }
            })
        if (document.querySelector(`.form-body-content.${element}`).querySelector(
            ".validate-alert")) {
            document.querySelector(`.form-body-content.${element}`).querySelector(
                ".validate-alert")
                .remove();
        };
        if (document.querySelector(`.form-body-content.${element}`).getElementsByClassName("date-picker-input")[0]) {
            document.querySelector(`.form-body-content.${element}`).querySelectorAll(".date-picker-input").forEach(e => {
                e.removeAttribute("data-datepicker-dateid")
                e.removeAttribute("data-datepicker-sstring")
                e.removeAttribute("data-datepicker-mstring")

            })
        }
    } catch (err) {
        console.error('cancelStep=' + err.lineNumber + ',' + err.message);
    }
}
// render storage
async function OnRenderedStorage() {
    document.querySelectorAll(".date-picker-input").forEach(e => {
        e.value = e.closest(".data-body-container").querySelector(".date-string").value;
        e.dataset.datepickerSstring = e.closest(".data-body-container").querySelector(
            ".date-string").value;
        e.dataset.datepickerDateid = e.closest(".data-body-container").querySelector(
            ".date-id") ? e.closest(".data-body-container").querySelector(".date-id")
            .value : '';
    });
    document.querySelectorAll(".data-timepicker-container").forEach(e => {
        if (e.querySelector(".data-timepicker-content").querySelector("input")) {
            e.querySelector(".data-timepicker-content").querySelector("input").value = e.querySelector(".time-string").value;
        }

    });

}

// render loaded functions
const welcomeFunction = () => {
    getStorageContractFloating('contractFloating_buyer');
    getStorageContractFloating('contractFloating_product');
    getStorageContractFloating('contractFloating_passenger');
}

//  get storage
const getStorageContractFloating = (type) => {
    try {
        if (type == 'contractFloating_buyer') {
            const dataStorage = localStorage.getItem('contractFloating_buyer');
            if (dataStorage) {
                const jsonDataStorage = JSON.parse(dataStorage);
                document.querySelector(".form-body-content.buyer").querySelector(".countryid").value = jsonDataStorage.value.countryid;
                document.querySelector(".form-body-content.buyer").querySelector(".cityid").value = jsonDataStorage.value.cityid;
                document.querySelector(".form-body-content.buyer").querySelector(".mid").value = jsonDataStorage.value.mid;
                document.querySelector(".form-body-content.buyer").querySelector(".accounttype").value = jsonDataStorage.value.accounttype;
                if (jsonDataStorage.value.mid == 24) {
                    document.querySelector(".buyer-agency")
                        .classList.add("unvisible");
                    document.querySelector(".buyer-passenger")
                        .classList.remove("unvisible");
                    document.querySelector(
                        ".data-selection-content").getElementsByClassName("d-inline")[0]
                        .querySelector("input[type=radio]").checked = true;
                    document.querySelector(
                        ".data-selection-content").getElementsByClassName("d-inline")[1]
                        .querySelector("input[type=radio]").checked = false;
                    document.querySelector(".buyer-passenger").querySelector(".name1").value =
                        jsonDataStorage.value.name1;
                    document.querySelector(".buyer-passenger").querySelector(".name2").value =
                        jsonDataStorage.value.name2;
                    document.querySelector(".buyer-passenger").querySelector(".tel").value =
                        jsonDataStorage.value.tel;
                    document.querySelector(".buyer-passenger").querySelector(".telcode").value =
                        jsonDataStorage.value.telcode;
                    document.querySelector(".buyer-passenger").querySelector(".mobile").value =
                        jsonDataStorage.value.mobile;
                    document.querySelector(".buyer-passenger").querySelector(".mobilecode").value =
                        jsonDataStorage.value.mobilecode;
                    document.querySelector(".buyer-passenger").querySelector(".email").value =
                        jsonDataStorage.value.email;
                    document.querySelector(".buyer-passenger").querySelector(".gender").value =
                        jsonDataStorage.value.gender;
                    if (jsonDataStorage.value.gender == 0) {
                        document.querySelector(".buyer-passenger").querySelector(".gender").closest(
                            ".data-body-container").querySelector(".data-input").value = "خانم";
                    } else {
                        document.querySelector(".buyer-passenger").querySelector(".gender").closest(
                            ".data-body-container").querySelector(".data-input").value = "آقا";

                    }
                    document.querySelector(".buyer-passenger").querySelector(".address").value =
                        jsonDataStorage.value.address;
                    document.querySelector(".buyer-passenger")
                        .classList.add("selected-buyer");

                    document.querySelector(".buyer-agency").querySelectorAll("input").forEach(
                        e => {
                            if (!e.readOnly && (e.getAttribute("data-name") !== null)) {
                                e.setAttribute("name", '')
                            }
                        });
                    document.querySelector(".buyer-passenger").querySelectorAll("input").forEach(
                        e => {
                            if (!e.readOnly && (e.getAttribute("data-name") !== null)) {
                                e.setAttribute("name", e.getAttribute("data-name"))
                            }
                        });

                } else {
                    document.querySelector(".buyer-agency")
                        .classList.remove("unvisible");
                    document.querySelector(".buyer-passenger")
                        .classList.add("unvisible");
                    document.querySelector(".buyer-passenger")
                        .classList.remove("selected-buyer");
                    document.querySelector(".buyer-agency")
                        .classList.add("selected-buyer");
                    document.querySelector(
                        ".data-selection-content").getElementsByClassName("d-inline")[1]
                        .querySelector("input[type=radio]").checked = true;
                    document.querySelector(
                        ".data-selection-content").getElementsByClassName("d-inline")[0]
                        .querySelector("input[type=radio]").checked = false;
                    document.querySelector(".buyer-passenger").querySelectorAll("input").forEach(
                        e => {
                            if (!e.readOnly && (e.getAttribute("data-name") !== null)) {
                                e.setAttribute("name", '')
                            }
                        });
                    document.querySelector(".buyer-agency").querySelectorAll("input").forEach(
                        e => {
                            if (!e.readOnly && (e.getAttribute("data-name") !== null)) {
                                e.setAttribute("name", e.getAttribute("data-name"))
                            }
                        });
                    document.querySelector(".buyer-agency").querySelector(".agencyname").value =
                        jsonDataStorage.value.agencyname;
                    document.querySelector(".buyer-agency-content").innerHTML = `<div class="data-schema-column d-grid-4">
<div class="data-body-container">
<div class="data-question-container font-weight"><span>اطلاعات
آژانس
:</span>
</div>
</div>
</div> <div class="data-schema-column d-grid-4">
<input type="hidden" name="_root.contract.account.info.agencyid" class="agencyid" value="${jsonDataStorage.value.agencyid}">
<div class="data-body-container">
<div class="data-question-container w_30"><span>نام آژانس :</span></div>
<div class="data-answer-container w_70"><input type="text" class="is-required data-input name1 readonly-data" readonly=""  onkeyup="checkInvalidStyle(this)"
value="${jsonDataStorage.value.name1}" name="_root.contract.account.info.agencyname" autocomplete="off">
</div>
</div>
<div class="data-body-container">
<div class="data-question-container w_30"><span>مدیر عامل :</span></div>
<div class="data-answer-container w_70"><input type="text" class="is-required data-input name2 readonly-data" readonly="" onkeyup="checkInvalidStyle(this)"
value="${jsonDataStorage.value.name2}" name="_root.contract.account.info.agencymanegername" autocomplete="off">
</div>
</div>
<div class="data-body-container has-drop-item">
<div class="data-question-container w_30"><span>شماره ثابت :</span></div>
<div class="data-answer-container w_70">
<input type="hidden" name="_root.contract.account.info.agencytell" class="data-concat">
<div class="d-grid grid-columns_70_30 has-two-part w_97">

<input onkeyup="this.value=this.value.replace(/[^0-9]/g, '');checkInvalidStyle(this);phoneKeyValidate(this)" type="text"
class="is-required data-input tel" value="${jsonDataStorage.value.tel}"><input type="text" class="is-required data-input dir-ltr telcode countryCode" data-load="0" autocomplete="off" value="${jsonDataStorage.value.telcode}" oninput="autoCompleteFilter(this,'country-list')"  onclick="toggleDropItemByLoad(this,'country-list','country')"></div>
<ul class="drop-item country-list"></ul>
</div>
</div>
<div class="data-body-container has-drop-item">
<div class="data-question-container w_30"><span>شماره همراه :</span></div>
<div class="data-answer-container w_70">
<input type="hidden" name="_root.contract.account.info.agencymobile" class="data-concat">
<div class="d-grid grid-columns_70_30 has-two-part w_97">

<input onkeyup="this.value=this.value.replace(/[^0-9]/g, '');checkInvalidStyle(this);mobileKeyValidate(this)" type="text"
class="is-required data-input mobile" value="${jsonDataStorage.value.mobilecode}"><input type="text" class="is-required data-input dir-ltr mobilecode countryCode" data-load="0" autocomplete="off" value="+98" oninput="autoCompleteFilter(this,'country-list')" onclick="toggleDropItemByLoad(this,'country-list','country')"></div>
<ul class="drop-item country-list"></ul>
</div>
</div>
<div class="data-body-container">
<div class="data-question-container w_30"><span>پست الکترونیک :</span></div>
<div class="data-answer-container w_70"><input type="text" class="is-required data-input email" onkeyup="checkInvalidStyle(this)"
value="${jsonDataStorage.value.email}" name="_root.contract.account.info.agencyemail" autocomplete="off">
</div>
</div>
<div class="data-body-container">
<div class="data-question-container w_30"><span>وب سایت :</span></div>
<div class="data-answer-container w_70"><input type="text" onkeyup="checkInvalidStyle(this)" class="data-input website" value="${jsonDataStorage.value.website}"
name="_root.contract.account.info.agencyweb" autocomplete="off">
</div>
</div>
<div class="data-body-container">
<div class="data-question-container w_30"><span>آدرس :</span></div>
<div class="data-answer-container w_70"><input type="text" onkeyup="checkInvalidStyle(this)" class="is-required data-input address"
value="${jsonDataStorage.value.address}"
name="_root.contract.account.info.agencyaddress" autocomplete="off">
</div>
</div>
</div><div class="clr"></div>`

                }
            }
        } else if (type == 'contractFloating_product') {
            const dataStorage = localStorage.getItem('contractFloating_product');
            if (dataStorage) {
                const jsonDataStorage = JSON.parse(dataStorage);
                for (const element of jsonDataStorage) {
                    document.querySelector(".selected-product").classList.add('unvisible');
                    document.querySelector(".selected-product").querySelectorAll("input").forEach(e => {
                        if (e.getAttribute("data-name")) {
                            e.setAttribute("name", "")
                        }
                    });
                    document.querySelector(".selected-product").classList.remove('selected-product');
                    document.querySelector(".product-type-content").querySelectorAll("li").forEach(e => {
                        if (e.querySelector("input").dataset.type == element.value.productType) {
                            e.querySelector("input").checked = true;
                        }
                    })
                    document.querySelectorAll(".product-container").forEach(e => {
                        if (e.getAttribute("id") == element.value.productType) {
                            e.classList.remove('unvisible');
                            e.querySelectorAll("input").forEach(ie => {
                                if (ie.getAttribute("data-name")) {
                                    ie.setAttribute("name", ie.getAttribute("data-name"))
                                }
                            });
                            e.classList.add('selected-product');
                        }
                    })

                    if (element.value.productType == 291) {
                        document.querySelector(".product-onewayFilght").querySelector(".begindate")
                            .value = element.value.begindate;
                        document.querySelector(".product-onewayFilght").querySelector(
                            ".begindateid").value = element.value.begindateid;
                        document.querySelector(".product-onewayFilght").querySelector(".classname")
                            .value = element.value.classname;
                        document.querySelector(".product-onewayFilght").querySelector(".classname")
                            .closest(".data-body-container").querySelector(".data-input").value =
                            element.value.classname;
                        document.querySelector(".product-onewayFilght").querySelector(".isSystemFlight").value = element.value.isSystemFlight;
                        if (element.value.isSystemFlight == "true") {
                            document.querySelector(".product-onewayFilght").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "سیستمی";
                        } else {
                            document.querySelector(".product-onewayFilght").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "چارتری";
                        }
                        document.querySelector(".product-onewayFilght").querySelector(".cabin_bar")
                            .value = element.value.cabin_bar;
                        document.querySelector(".product-onewayFilght").querySelector(".cabin_bar").nextElementSibling
                            .value = element.value.cabin_unit;
                        document.querySelector(".product-onewayFilght").querySelector(".checked_bar")
                            .value = element.value.checked_bar;
                        document.querySelector(".product-onewayFilght").querySelector(".checked_bar").nextElementSibling
                            .value = element.value.checked_unit;
                        document.querySelector(".product-onewayFilght").querySelector(".refnumber")
                            .value = element.value.refnumber;
                        const appended_element = document.querySelector(".product-onewayFilght")
                            .querySelector(".data-parent-container").querySelector(
                                ".fieldset-body-container").innerHTML;
                        document.querySelector(".product-onewayFilght").querySelector(
                            ".data-parent-container").innerHTML = "";
                        for (const info of element.value.details) {
                            const child = document.createElement("fieldset");
                            child.className = "fieldset-body-container p-relative dir-rtl";
                            child.dataset.index = info.index;
                            child.setAttribute("id", `${info.index}-oneway-product`);
                            child.innerHTML = appended_element;
                            if (info.index > 1) {
                                child.querySelector(".first-legend").classList.remove("add");
                                child.querySelector(".first-legend").classList.add("remove");
                                child.querySelector(".first-legend").setAttribute(`onclick`,
                                    `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                child.querySelector(".first-legend").innerHTML =
                                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                            };
                            setInputIndex(child, info.index);

                            child.querySelector(".startAirport").value = info.startAirport;
                            child.querySelector(".startAirportId").value = info.startAirportId;

                            child.querySelector(".endAirport").value = info.endAirport;
                            child.querySelector(".endAirportId").value = info.endAirportId;
                            child.querySelector(".airline").value = info.airline;
                            child.querySelector(".airlineId").value = info.airlineId;
                            child.querySelector(".airlineImage").value = info.airlineImage;
                            child.querySelector(".airplane").value = info.airplane;
                            child.querySelector(".flightNumber").value = info.flightNumber;
                            child.querySelector(".timing").value = info.timing;
                            child.querySelector(".exit_time").value = info.exit_time;
                            child.querySelector(".exitid").value = info.exitid;
                            child.querySelector(".arrival_time").value = info.arrival_time;
                            child.querySelector(".arrivalid").value = info.arrivalid;
                            child.querySelector(".userday").value = info.userday;
                            if (info.userday == 0) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز قبل";
                            } else if (info.userday == 1) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "همان روز";

                            } else {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز بعد";

                            }
                            child.querySelector(".stoptime").value = info.stoptime;
                            child.querySelector(".infant_rules").value = info.infant_rules;
                            child.querySelector(".child_rules").value = info.child_rules;
                            document.querySelector(".product-onewayFilght").querySelector(
                                ".data-parent-container").insertAdjacentElement('beforeend',
                                    child);
                            setLegendText(document.querySelector(".product-onewayFilght").querySelector(".data-parent-container"));


                        }

                    } else if (element.value.productType == 290) {
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".begindate")
                            .value = element.value.departure.begindate;
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(
                            ".begindateid").value = element.value.departure.begindateid;
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".classname")
                            .value = element.value.departure.classname;
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".classname")
                            .closest(".data-body-container").querySelector(".data-input").value =
                            element.value.departure.classname;
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".isSystemFlight").value = element.value.departure.isSystemFlight;
                        if (element.value.departure.isSystemFlight == "true") {
                            document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "سیستمی";
                        } else {
                            document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "چارتری";
                        }
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".cabin_bar")
                            .value = element.value.departure.cabin_bar;
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".cabin_bar")
                            .nextElementSibling.value = element.value.departure.cabin_unit;
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".checked_bar")
                            .value = element.value.departure.checked_bar;
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".checked_bar")
                            .nextElementSibling.value = element.value.departure.checked_unit;
                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".refnumber")
                            .value = element.value.departure.refnumber;

                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".begindate")
                            .value = element.value.destination.begindate;
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(
                            ".begindateid").value = element.value.destination.begindateid;
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".classname")
                            .value = element.value.destination.classname;
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".classname")
                            .closest(".data-body-container").querySelector(".data-input").value =
                            element.value.destination.classname;

                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".isSystemFlight").value = element.value.destination.isSystemFlight;
                        if (element.value.destination.isSystemFlight == "true") {
                            document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "سیستمی";
                        } else {
                            document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "چارتری";
                        }
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".cabin_bar")
                            .value = element.value.destination.cabin_bar;
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".cabin_bar").nextElementSibling
                            .value = element.value.destination.cabin_unit;
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".checked_bar")
                            .value = element.value.destination.checked_bar;
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".checked_bar").nextElementSibling.value = element.value.destination.checked_unit;
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".refnumber")
                            .value = element.value.destination.refnumber;


                        const appended_element_departure = document.querySelector(".product-roundtripFilght").querySelector(".departure")
                            .querySelector(".data-parent-container").querySelector(
                                ".fieldset-body-container").innerHTML;


                        const appended_element_destination = document.querySelector(".product-roundtripFilght").querySelector(".destination")
                            .querySelector(".data-parent-container").querySelector(
                                ".fieldset-body-container").innerHTML;

                        document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(
                            ".data-parent-container").innerHTML = "";
                        document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(
                            ".data-parent-container").innerHTML = "";
                        for (const info of element.value.departure.detailsDeparture) {
                            const child = document.createElement("fieldset");
                            child.className = "fieldset-body-container p-relative dir-rtl";
                            child.dataset.index = info.index;
                            child.setAttribute("id", `${info.index}-roundTripDeparture-product`);
                            child.innerHTML = appended_element_departure;
                            if (info.index > 1) {
                                child.querySelector(".first-legend").classList.remove("add");
                                child.querySelector(".first-legend").classList.add("remove");
                                child.querySelector(".first-legend").setAttribute(`onclick`,
                                    `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                child.querySelector(".first-legend").innerHTML =
                                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                            };
                            setInputIndex(child, info.index);

                            child.querySelector(".startAirport").value = info.startAirport;
                            child.querySelector(".startAirportId").value = info.startAirportId;

                            child.querySelector(".endAirport").value = info.endAirport;
                            child.querySelector(".endAirportId").value = info.endAirportId;
                            child.querySelector(".airline").value = info.airline;
                            child.querySelector(".airlineId").value = info.airlineId;
                            child.querySelector(".airlineImage").value = info.airlineImage;
                            child.querySelector(".airplane").value = info.airplane;
                            child.querySelector(".flightNumber").value = info.flightNumber;
                            child.querySelector(".timing").value = info.timing;
                            child.querySelector(".exit_time").value = info.exit_time;
                            child.querySelector(".exitid").value = info.exitid;
                            child.querySelector(".arrival_time").value = info.arrival_time;
                            child.querySelector(".arrivalid").value = info.arrivalid;
                            child.querySelector(".userday").value = info.userday;
                            if (info.userday == 0) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز قبل";
                            } else if (info.userday == 1) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "همان روز";

                            } else {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز بعد";

                            }
                            child.querySelector(".stoptime").value = info.stoptime;
                            child.querySelector(".infant_rules").value = info.infant_rules;
                            child.querySelector(".child_rules").value = info.child_rules;
                            document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(
                                ".data-parent-container").insertAdjacentElement('beforeend',
                                    child);
                            setLegendText(document.querySelector(".product-roundtripFilght").querySelector(".departure").querySelector(".data-parent-container"));
                        }


                        for (const info of element.value.destination.detailsDestination) {
                            const child = document.createElement("fieldset");
                            child.className = "fieldset-body-container p-relative dir-rtl";
                            child.dataset.index = info.index;
                            child.setAttribute("id", `${info.index}-roundTripdestination-product`);
                            child.innerHTML = appended_element_destination;
                            if (info.index > 1) {
                                child.querySelector(".first-legend").classList.remove("add");
                                child.querySelector(".first-legend").classList.add("remove");
                                child.querySelector(".first-legend").setAttribute(`onclick`,
                                    `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                child.querySelector(".first-legend").innerHTML =
                                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                            };
                            setInputIndex(child, info.index);

                            child.querySelector(".startAirport").value = info.startAirport;
                            child.querySelector(".startAirportId").value = info.startAirportId;

                            child.querySelector(".endAirport").value = info.endAirport;
                            child.querySelector(".endAirportId").value = info.endAirportId;
                            child.querySelector(".airline").value = info.airline;
                            child.querySelector(".airlineId").value = info.airlineId;
                            child.querySelector(".airlineImage").value = info.airlineImage;
                            child.querySelector(".airplane").value = info.airplane;
                            child.querySelector(".flightNumber").value = info.flightNumber;
                            child.querySelector(".timing").value = info.timing;
                            child.querySelector(".exit_time").value = info.exit_time;
                            child.querySelector(".exitid").value = info.exitid;
                            child.querySelector(".arrival_time").value = info.arrival_time;
                            child.querySelector(".arrivalid").value = info.arrivalid;
                            child.querySelector(".userday").value = info.userday;
                            if (info.userday == 0) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز قبل";
                            } else if (info.userday == 1) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "همان روز";

                            } else {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز بعد";
                            }
                            child.querySelector(".stoptime").value = info.stoptime;
                            child.querySelector(".infant_rules").value = info.infant_rules;
                            child.querySelector(".child_rules").value = info.child_rules;
                            document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(
                                ".data-parent-container").insertAdjacentElement('beforeend',
                                    child);
                            setLegendText(document.querySelector(".product-roundtripFilght").querySelector(".destination").querySelector(".data-parent-container"));

                        }
                    } else if (element.value.productType == 251) {
                        if (element.value.visa) {
                            document.querySelector(".product-hotel").querySelector(".has-visa").querySelector("input[type=radio]").checked = true;
                            document.querySelector(".product-hotel").querySelector(".visa").classList.remove("unvisible");
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".startCountry")
                                .value = element.value.visa.startCountry;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".startCountryId")
                                .value = element.value.visa.startCountryId;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(
                                ".visaname").value = element.value.visa.visaname;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".begindate")
                                .value = element.value.visa.begindate;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".begindateid")
                                .value = element.value.visa.begindateid;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".broker")
                                .value = element.value.visa.broker;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".brokerid")
                                .value = element.value.visa.brokerid;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".type")
                                .value = element.value.visa.type;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".type").closest(".data-body-container").querySelector(".data-input")
                                .value = element.value.visa.type;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".visit_log")
                                .value = element.value.visa.visit_log;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".visit_log").closest(".data-body-container").querySelector(".data-input")
                                .value = element.value.visa.visit_log;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".application")
                                .value = element.value.visa.application;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".application").closest(".data-body-container").querySelector(".data-input")
                                .value = element.value.visa.application;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".time")
                                .value = element.value.visa.time;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".months")
                                .value = element.value.visa.months;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".infant_rules")
                                .value = element.value.visa.infant_rules;
                            document.querySelector(".product-hotel").querySelector(".visa").querySelector(".child_rules ")
                                .value = element.value.visa.child_rules;
                        } else {
                            document.querySelector(".product-hotel").querySelector(".visa").querySelectorAll("input").forEach(e => {
                                e.setAttribute("name", "")

                            });
                        }

                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(
                            ".startCity").value = element.value.startCity;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(
                            ".startCityId").value = element.value.startCityId;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".hotelname")
                            .value = element.value.hotelname;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".hotelid")
                            .value = element.value.hotelid;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".star")
                            .value = element.value.star;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".enddate")
                            .value = element.value.enddate;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".enddateid")
                            .value = element.value.enddateid;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".begindate")
                            .value = element.value.begindate;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".begindateid")
                            .value = element.value.begindateid;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".exit_time")
                            .value = element.value.exit_time;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".exitid")
                            .value = element.value.exitid;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".arrival_time")
                            .value = element.value.arrival_time;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".arrivalid")
                            .value = element.value.arrivalid;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".broker")
                            .value = element.value.broker;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".brokerid")
                            .value = element.value.brokerid;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".refnumber")
                            .value = element.value.refnumber;
                        const appended_element = document.querySelector(".product-hotel").querySelector(".hotel")
                            .querySelector(".data-parent-container").querySelector(
                                ".fieldset-body-container").innerHTML;
                        document.querySelector(".product-hotel").querySelector(".hotel").querySelector(
                            ".data-parent-container").innerHTML = "";
                        for (const info of element.value.details) {
                            const child = document.createElement("fieldset");
                            child.className = "fieldset-body-container p-relative dir-rtl";
                            child.dataset.index = info.index;
                            child.setAttribute("id", `${info.index}-hotel-product`);
                            child.innerHTML = appended_element;
                            if (info.index > 1) {
                                child.querySelector(".first-legend").classList.remove("add");
                                child.querySelector(".first-legend").classList.add("remove");
                                child.querySelector(".first-legend").setAttribute(`onclick`,
                                    `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                child.querySelector(".first-legend").innerHTML =
                                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                            };
                            setInputIndex(child, info.index);
                            child.querySelector(".roomname").value = info.roomname;
                            child.querySelector(".roomid").value = info.roomid;
                            child.querySelector(".onrequest").value = info.onrequest;
                            if (info.onrequest == 0) {
                                child.querySelector(".onrequest").closest(".data-body-container").querySelector(".data-input").value = "onrequest";
                            } else {
                                child.querySelector(".onrequest").closest(".data-body-container").querySelector(".data-input").value = "available";
                            }
                            child.querySelector(".services").value = info.services;
                            child.querySelector(".services").closest(".data-body-container").querySelector(".data-input").value = info.services;
                            child.querySelector(".viewname").value = info.viewname;
                            child.querySelector(".viewname").closest(".data-body-container").querySelector(".data-input").value = info.viewname;
                            child.querySelector(".infant_rules").value = info.infant_rules;
                            child.querySelector(".child_rules").value = info.child_rules;
                            child.querySelector(".childWo_rules").value = info.childWo_rules;
                            document.querySelector(".product-hotel").querySelector(".hotel").querySelector(
                                ".data-parent-container").insertAdjacentElement('beforeend',
                                    child);
                            setLegendText(document.querySelector(".product-hotel").querySelector(".hotel").querySelector(".data-parent-container"));


                        }
                        getServiceTransferStorage(element, 'product-hotel', 'hotelService', 3);

                    } else if (element.value.productType == 249) {
                        if (element.value.insurance) {
                            document.querySelector(".product-tour").querySelector(".has-insurance").querySelector("input[type=radio]").checked = true;
                            document.querySelector(".product-tour").querySelector(".insurance").classList.remove("unvisible");
                            document.querySelector(".product-tour").querySelector(".insurance").querySelector(".startCountry")
                                .value = element.value.insurance.startCountry;
                            document.querySelector(".product-tour").querySelector(".insurance").querySelector(".startCountryId")
                                .value = element.value.insurance.startCountryId;
                            document.querySelector(".product-tour").querySelector(".insurance").querySelector(
                                ".insurancename").value = element.value.insurance.insurancename;
                            document.querySelector(".product-tour").querySelector(".insurance").querySelectorAll("input").forEach(e => {
                                e.classList.add("is-required")
                            });
                        } else {
                            document.querySelector(".product-tour").querySelector(".insurance").querySelectorAll("input").forEach(e => {
                                e.setAttribute("name", "")
                                e.classList.remove("is-required")
                            });
                        }

                        if (element.value.visa) {
                            document.querySelector(".product-tour").querySelector(".has-visa").querySelector("input[type=radio]").checked = true;
                            document.querySelector(".product-tour").querySelector(".visa").classList.remove("unvisible");
                            const appended_element = document.querySelector(".product-tour").querySelector(".visa")
                                .querySelector(".data-parent-container").querySelector(
                                    ".fieldset-body-container").innerHTML;
                            document.querySelector(".product-tour").querySelector(".visa").querySelector(
                                ".data-parent-container").innerHTML = "";
                            for (const info of element.value.visa.detailsVisa) {
                                const child = document.createElement("fieldset");
                                child.className = "fieldset-body-container p-relative dir-rtl";
                                child.dataset.index = info.index;
                                child.setAttribute("id", `${info.index}-tourVisa-product`);
                                child.innerHTML = appended_element;
                                if (info.index > 21) {
                                    child.querySelector(".first-legend").classList.remove("add");
                                    child.querySelector(".first-legend").classList.add("remove");
                                    child.querySelector(".first-legend").setAttribute(`onclick`,
                                        `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                    child.querySelector(".first-legend").innerHTML =
                                        `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                                };
                                setInputIndex(child, info.index);
                                child.querySelector(".startCountry").value = info.startCountry;
                                child.querySelector(".startCountryId").value = info.startCountryId;
                                child.querySelector(".visaname").value = info.visaname;
                                child.querySelector(".begindate").value = info.begindate;
                                child.querySelector(".begindateid").value = info.begindateid;
                                child.querySelector(".broker").value = info.broker;
                                child.querySelector(".brokerid").value = info.brokerid;
                                child.querySelector(".type").value = info.type;
                                child.querySelector(".time").value = info.time;
                                child.querySelector(".visit_log").value = info.visit_log;
                                child.querySelector(".application").value = info.application;
                                child.querySelector(".months").value = info.months;
                                child.querySelector(".infant_rules").value = info.infant_rules;
                                child.querySelector(".child_rules").value = info.child_rules;
                                child.querySelector(".type").closest(".data-body-container").querySelector(".data-input")
                                    .value = info.type;
                                child.querySelector(".application").closest(".data-body-container").querySelector(".data-input")
                                    .value = info.application;
                                child.querySelector(".visit_log").closest(".data-body-container").querySelector(".data-input")
                                    .value = info.visit_log;
                                document.querySelector(".product-tour").querySelector(".visa").querySelector(
                                    ".data-parent-container").insertAdjacentElement('beforeend',
                                        child);
                                setLegendText(document.querySelector(".product-tour").querySelector(".visa").querySelector(".data-parent-container"));
                            }
                            document.querySelector(".product-tour").querySelector(".visa").querySelectorAll("input").forEach(e => {
                                if (!e.classList.contains("check-empty")) {
                                    e.classList.add("is-required")
                                }
                            });
                            document.querySelector(".product-tour").querySelector(".visa").querySelectorAll(".check-date-picker").forEach(e => {
                                e.classList.add("date-picker-content")
                            });

                        } else {
                            document.querySelector(".product-tour").querySelector(".visa").querySelectorAll("input").forEach(e => {
                                e.setAttribute("name", "")
                                if (!e.classList.contains("check-empty")) {
                                    e.classList.remove("is-required")
                                }


                            });
                            document.querySelector(".product-tour").querySelector(".visa").querySelectorAll(".check-date-picker").forEach(e => {
                                e.classList.remove("date-picker-content")
                            });
                        }
                        getServiceTransferStorage(element, 'product-tour', 'tourService', 10);



                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".begindate")
                            .value = element.value.flight.departure.begindate;
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(
                            ".begindateid").value = element.value.flight.departure.begindateid;
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".classname")
                            .value = element.value.flight.departure.classname;
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".classname")
                            .closest(".data-body-container").querySelector(".data-input").value =
                            element.value.flight.departure.classname;
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".isSystemFlight").value = element.value.flight.departure.isSystemFlight;
                        if (element.value.flight.departure.isSystemFlight == "true") {
                            document.querySelector(".product-tour").querySelector(".departure").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "سیستمی";
                        } else {
                            document.querySelector(".product-tour").querySelector(".departure").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "چارتری";
                        }
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".cabin_bar")
                            .value = element.value.flight.departure.cabin_bar;
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".cabin_bar").nextElementSibling
                            .value = element.value.flight.departure.cabin_unit;
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".checked_bar")
                            .value = element.value.flight.departure.checked_bar;
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".checked_bar").nextElementSibling
                            .value = element.value.flight.departure.checked_unit;
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(".refnumber")
                            .value = element.value.flight.departure.refnumber;

                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".begindate")
                            .value = element.value.flight.destination.begindate;
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(
                            ".begindateid").value = element.value.flight.destination.begindateid;
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".classname")
                            .value = element.value.flight.destination.classname;
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".classname")
                            .closest(".data-body-container").querySelector(".data-input").value = element.value.flight.destination.classname;
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".isSystemFlight").value = element.value.flight.destination.isSystemFlight;
                        if (element.value.flight.destination.isSystemFlight == "true") {
                            document.querySelector(".product-tour").querySelector(".destination").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "سیستمی";
                        } else {
                            document.querySelector(".product-tour").querySelector(".destination").querySelector(".isSystemFlight").closest(".data-body-container").querySelector(".data-input").value = "چارتری";
                        }
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".cabin_bar")
                            .value = element.value.flight.destination.cabin_bar;
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".cabin_bar").nextElementSibling
                            .value = element.value.flight.destination.cabin_unit;
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".checked_bar")
                            .value = element.value.flight.destination.checked_bar;
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".checked_bar").nextElementSibling
                            .value = element.value.flight.destination.checked_unit;
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(".refnumber")
                            .value = element.value.flight.destination.refnumber;


                        const appended_element_departure = document.querySelector(".product-tour").querySelector(".departure")
                            .querySelector(".data-parent-container").querySelector(
                                ".fieldset-body-container").innerHTML;


                        const appended_element_destination = document.querySelector(".product-tour").querySelector(".destination")
                            .querySelector(".data-parent-container").querySelector(
                                ".fieldset-body-container").innerHTML;

                        const appended_element_hotel = document.querySelector(".product-tour").querySelector(".hotel").innerHTML;
                        const appended_element_room = document.querySelector(".product-tour").querySelector(".hotel").querySelector(".data-parent-container").querySelector(".fieldset-body-container").innerHTML;
                        document.querySelector(".product-tour").querySelector(".data-parent-hotel").innerHTML = "";
                        document.querySelector(".product-tour").querySelector(".departure").querySelector(
                            ".data-parent-container").innerHTML = "";
                        document.querySelector(".product-tour").querySelector(".destination").querySelector(
                            ".data-parent-container").innerHTML = "";
                        for (const info of element.value.flight.departure.detailsDeparture) {
                            const child = document.createElement("fieldset");
                            child.className = "fieldset-body-container p-relative dir-rtl";
                            child.dataset.index = info.index;
                            child.setAttribute("id", `${info.index}-tourDeparture-product`);
                            child.innerHTML = appended_element_departure;
                            if (info.index > 1) {
                                child.querySelector(".first-legend").classList.remove("add");
                                child.querySelector(".first-legend").classList.add("remove");
                                child.querySelector(".first-legend").setAttribute(`onclick`,
                                    `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                child.querySelector(".first-legend").innerHTML =
                                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                            };
                            setInputIndex(child, info.index);

                            child.querySelector(".startAirport").value = info.startAirport;
                            child.querySelector(".startAirportId").value = info.startAirportId;

                            child.querySelector(".endAirport").value = info.endAirport;
                            child.querySelector(".endAirportId").value = info.endAirportId;
                            child.querySelector(".airline").value = info.airline;
                            child.querySelector(".airlineId").value = info.airlineId;
                            child.querySelector(".airlineImage").value = info.airlineImage;
                            child.querySelector(".airplane").value = info.airplane;
                            child.querySelector(".flightNumber").value = info.flightNumber;
                            child.querySelector(".timing").value = info.timing;
                            child.querySelector(".exit_time").value = info.exit_time;
                            child.querySelector(".exitid").value = info.exitid;
                            child.querySelector(".arrival_time").value = info.arrival_time;
                            child.querySelector(".arrivalid").value = info.arrivalid;
                            child.querySelector(".userday").value = info.userday;
                            if (info.userday == 0) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز قبل";
                            } else if (info.userday == 1) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "همان روز";

                            } else {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز بعد";

                            }
                            child.querySelector(".stoptime").value = info.stoptime;
                            child.querySelector(".infant_rules").value = info.infant_rules;
                            child.querySelector(".child_rules").value = info.child_rules;
                            document.querySelector(".product-tour").querySelector(".departure").querySelector(
                                ".data-parent-container").insertAdjacentElement('beforeend',
                                    child);
                            setLegendText(document.querySelector(".product-tour").querySelector(".departure").querySelector(".data-parent-container"));

                        }


                        for (const info of element.value.flight.destination.detailsDestination) {
                            const child = document.createElement("fieldset");
                            child.className = "fieldset-body-container p-relative dir-rtl";
                            child.dataset.index = info.index;
                            child.setAttribute("id", `${info.index}-tourDestination-product`);
                            child.innerHTML = appended_element_destination;
                            if (info.index > 1) {
                                child.querySelector(".first-legend").classList.remove("add");
                                child.querySelector(".first-legend").classList.add("remove");
                                child.querySelector(".first-legend").setAttribute(`onclick`,
                                    `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                child.querySelector(".first-legend").innerHTML =
                                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                            };
                            setInputIndex(child, info.index);

                            child.querySelector(".startAirport").value = info.startAirport;
                            child.querySelector(".startAirportId").value = info.startAirportId;

                            child.querySelector(".endAirport").value = info.endAirport;
                            child.querySelector(".endAirportId").value = info.endAirportId;
                            child.querySelector(".airline").value = info.airline;
                            child.querySelector(".airlineId").value = info.airlineId;
                            child.querySelector(".airlineImage").value = info.airlineImage;
                            child.querySelector(".airplane").value = info.airplane;
                            child.querySelector(".flightNumber").value = info.flightNumber;
                            child.querySelector(".timing").value = info.timing;
                            child.querySelector(".exit_time").value = info.exit_time;
                            child.querySelector(".exitid").value = info.exitid;
                            child.querySelector(".arrival_time").value = info.arrival_time;
                            child.querySelector(".arrivalid").value = info.arrivalid;
                            child.querySelector(".userday").value = info.userday;
                            if (info.userday == 0) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز قبل";
                            } else if (info.userday == 1) {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "همان روز";

                            } else {
                                child.querySelector(".userday").closest(".data-body-container")
                                    .querySelector(".data-input").value = "روز بعد";
                            }
                            child.querySelector(".stoptime").value = info.stoptime;
                            child.querySelector(".infant_rules").value = info.infant_rules;
                            child.querySelector(".child_rules").value = info.child_rules;
                            document.querySelector(".product-tour").querySelector(".destination").querySelector(
                                ".data-parent-container").insertAdjacentElement('beforeend',
                                    child);
                            setLegendText(document.querySelector(".product-tour").querySelector(".destination").querySelector(".data-parent-container"));

                        }
                        for (const info of element.value.hotel) {
                            const child = document.createElement("fieldset");
                            child.className = "hotel dir-ltr";
                            child.dataset.index = info.index;
                            child.innerHTML = appended_element_hotel;
                            child.setAttribute("id", `${info.index}-tourHotel-product`)
                            if (info.index > 4) {
                                child.querySelector(".first-legend").classList.remove("add");
                                child.querySelector(".first-legend").classList.add("remove");
                                child.querySelector(".first-legend").setAttribute(`onclick`,
                                    `removeChildSection(this,"hotel dir-ltr")`);
                                child.querySelector(".first-legend").innerHTML =
                                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                            };
                            setInputIndex(child, info.index);
                            child.querySelector(".startCity").value = info.startCity;
                            child.querySelector(".startCityId").value = info.startCityId;
                            child.querySelector(".hotelname").value = info.hotelname;
                            child.querySelector(".hotelid").value = info.hotelid;
                            child.querySelector(".star").value = info.star;
                            child.querySelector(".enddate").value = info.enddate;
                            child.querySelector(".enddateid").value = info.enddateid;
                            child.querySelector(".begindate").value = info.begindate;
                            child.querySelector(".begindateid").value = info.begindateid;
                            child.querySelector(".exit_time").value = info.exit_time;
                            child.querySelector(".exitid").value = info.exitid;
                            child.querySelector(".arrival_time").value = info.arrival_time;
                            child.querySelector(".arrivalid").value = info.arrivalid;
                            child.querySelector(".broker").value = info.broker;
                            child.querySelector(".brokerid").value = info.brokerid;
                            child.querySelector(".refnumber").value = info.refnumber;

                            child.querySelector(".data-parent-container").innerHTML = "";
                            for (const item of info.details) {
                                const roomChild = document.createElement("fieldset");
                                roomChild.className = "fieldset-body-container p-relative dir-rtl";
                                roomChild.dataset.index = item.index;
                                roomChild.setAttribute("id", `${info.index}-${item.index}-tourHotelRoom-product`);
                                roomChild.innerHTML = appended_element_room;
                                if (item.index > 1) {
                                    roomChild.querySelector(".first-legend").classList.remove("add");
                                    roomChild.querySelector(".first-legend").classList.add("remove");
                                    roomChild.querySelector(".first-legend").setAttribute(`onclick`,
                                        `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                    roomChild.querySelector(".first-legend").innerHTML =
                                        `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                                };
                                setInputIndex(roomChild, item.index, 'tourHotelRoom', info.index);
                                roomChild.querySelector(".roomname").value = item.roomname;
                                roomChild.querySelector(".roomid").value = item.roomid;
                                roomChild.querySelector(".onrequest").value = item.onrequest;
                                if (item.onrequest == 0) {
                                    roomChild.querySelector(".onrequest").closest(".data-body-container").querySelector(".data-input").value = "onrequest";
                                } else {
                                    roomChild.querySelector(".onrequest").closest(".data-body-container").querySelector(".data-input").value = "available";
                                }
                                roomChild.querySelector(".services").value = item.services;
                                roomChild.querySelector(".services").closest(".data-body-container").querySelector(".data-input").value = item.services;
                                roomChild.querySelector(".viewname").value = item.viewname;
                                roomChild.querySelector(".viewname").closest(".data-body-container").querySelector(".data-input").value = item.viewname;
                                roomChild.querySelector(".infant_rules").value = item.infant_rules;
                                roomChild.querySelector(".child_rules").value = item.child_rules;
                                roomChild.querySelector(".childWo_rules").value = item.childWo_rules;
                                child.querySelector(
                                    ".data-parent-container").insertAdjacentElement('beforeend',
                                        roomChild);
                                setLegendText(child.querySelector(".data-parent-container"));

                            }

                            document.querySelector(".product-tour").querySelector(
                                ".data-parent-hotel").insertAdjacentElement('beforeend',
                                    child);
                        }


                    } else if (element.value.productType == 139) {
                        const appended_element = document.querySelector(".product-insurance")
                            .querySelector(".data-parent-container").querySelector(
                                ".fieldset-body-container").innerHTML;
                        document.querySelector(".product-insurance").querySelector(
                            ".data-parent-container").innerHTML = "";
                        for (const info of element.value.details) {
                            const child = document.createElement("fieldset");
                            child.className = "fieldset-body-container p-relative dir-rtl";
                            child.dataset.index = info.index;
                            child.setAttribute("id", `${info.index}-insurance-product`);
                            child.innerHTML = appended_element;
                            if (info.index > 1) {
                                child.querySelector(".first-legend").classList.remove("add");
                                child.querySelector(".first-legend").classList.add("remove");
                                child.querySelector(".first-legend").setAttribute(`onclick`,
                                    `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                                child.querySelector(".first-legend").innerHTML =
                                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                            };
                            setInputIndex(child, info.index);
                            child.querySelector(".startCountry").value = info.startCountry;
                            child.querySelector(".startCountryId").value = info.startCountryId;
                            child.querySelector(".insurancename").value = info.insurancename;
                            child.querySelector(".begindate").value = info.begindate;
                            child.querySelector(".begindateid").value = info.begindateid;
                            child.querySelector(".enddate").value = info.enddate;
                            child.querySelector(".enddateid").value = info.enddateid;
                            document.querySelector(".product-insurance").querySelector(
                                ".data-parent-container").insertAdjacentElement('beforeend',
                                    child);
                            setLegendText(document.querySelector(".product-insurance").querySelector(".data-parent-container"));
                        }
                    } else if (element.value.productType == 250) {
                        document.querySelector(".product-visa").querySelector(".startCountry")
                            .value = element.value.startCountry;
                        document.querySelector(".product-visa").querySelector(".startCountryId")
                            .value = element.value.startCountryId;
                        document.querySelector(".product-visa").querySelector(
                            ".visaname").value = element.value.visaname;
                        document.querySelector(".product-visa").querySelector(".begindate")
                            .value = element.value.begindate;
                        document.querySelector(".product-visa").querySelector(".begindateid")
                            .value = element.value.begindateid;
                        document.querySelector(".product-visa").querySelector(".broker")
                            .value = element.value.broker;
                        document.querySelector(".product-visa").querySelector(".brokerid")
                            .value = element.value.brokerid;
                        document.querySelector(".product-visa").querySelector(".type")
                            .value = element.value.type;
                        document.querySelector(".product-visa").querySelector(".type").closest(".data-body-container").querySelector(".data-input")
                            .value = element.value.type;
                        document.querySelector(".product-visa").querySelector(".visit_log")
                            .value = element.value.visit_log;
                        document.querySelector(".product-visa").querySelector(".visit_log").closest(".data-body-container").querySelector(".data-input")
                            .value = element.value.visit_log;
                        document.querySelector(".product-visa").querySelector(".application")
                            .value = element.value.application;
                        document.querySelector(".product-visa").querySelector(".application").closest(".data-body-container").querySelector(".data-input")
                            .value = element.value.application;
                        document.querySelector(".product-visa").querySelector(".time")
                            .value = element.value.time;
                        document.querySelector(".product-visa").querySelector(".months")
                            .value = element.value.months;
                        document.querySelector(".product-visa").querySelector(".infant_rules")
                            .value = element.value.infant_rules;
                        document.querySelector(".product-visa").querySelector(".child_rules ")
                            .value = element.value.child_rules;

                    } else if (element.value.productType == 501) {
                        getServiceTransferStorage(element, 'product-service', 'service', 2);

                    }

                }

            }
        } else if (type == 'contractFloating_passenger') {
            const dataStorage = localStorage.getItem('contractFloating_passenger');
            if (dataStorage) {
                const jsonDataStorage = JSON.parse(dataStorage);
                const appended_element = document.querySelector(".form-body-content.passenger")
                    .querySelector(".data-parent-container").querySelector(
                        ".fieldset-body-container").innerHTML;
                document.querySelector(".form-body-content.passenger").querySelector(
                    ".data-parent-container").innerHTML = "";

                for (const element of jsonDataStorage) {
                    const child = document.createElement("fieldset");
                    child.className = "fieldset-body-container p-relative dir-rtl";
                    child.dataset.index = element.value.index;
                    child.setAttribute("id", `${element.value.index}-passenger`);
                    child.innerHTML = appended_element;
                    if (element.value.index > 1) {
                        child.querySelector(".first-legend").classList.remove("add");
                        child.querySelector(".first-legend").classList.add("remove");
                        child.querySelector(".first-legend").setAttribute(`onclick`,
                            `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                        child.querySelector(".first-legend").innerHTML =
                            `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
                    };
                    if (element.value.roomid) {
                        child.querySelector(".roomid").setAttribute("name", child.querySelector(".roomid").getAttribute("data-name"))
                    };
                    if (element.value.ticketno) {
                        child.querySelector(".ticketno").setAttribute("name", child.querySelector(".ticketno").getAttribute("data-name"))
                    };
                    if (element.value.ins_code) {
                        child.querySelector(".ins_code").setAttribute("name", child.querySelector(".ins_code").getAttribute("data-name"))
                        child.querySelector(".file_address").setAttribute("name", child.querySelector(".file_address").getAttribute("data-name"))
                    }
                    if (element.value.fathername) {
                        child.querySelector(".fathername").setAttribute("name", child.querySelector(".fathername").getAttribute("data-name"))
                        child.querySelector(".birthcountryId").setAttribute("name", child.querySelector(".birthcountryId").getAttribute("data-name"))
                        child.querySelector(".passportissuecountryId").setAttribute("name", child.querySelector(".passportissuecountryId").getAttribute("data-name"))
                        child.querySelector(".passportissuedate").setAttribute("name", child.querySelector(".passportissuedate").getAttribute("data-name"))
                    }
                    setInputIndex(child, element.value.index);
                    child.querySelector(".firstname").value = element.value.firstname;
                    child.querySelector(".lastname").value = element.value.lastname;
                    child.querySelector(".nationalcode").value = element.value.nationalcode;
                    child.querySelector(".issuecountry").value = element.value.issuecountry;
                    child.querySelector(".issuecountryId").value = element.value.issuecountryId;
                    child.querySelector(".birthday").value = element.value.birthday;
                    child.querySelector(".passportcode").value = element.value.passportcode;
                    child.querySelector(".passportexpiration").value = element.value
                        .passportexpiration;
                    child.querySelector(".nationality").value = element.value.nationality;
                    child.querySelector(".nationalityId").value = element.value.nationalityId;
                    child.querySelector(".passengerType").value = element.value.passengerType;
                    child.querySelector(".gender").value = element.value.gender;
                    if (element.value.ticketno) {
                        child.querySelector(".ticketno").value = element.value.ticketno;
                    }
                    if (element.value.ins_code) {
                        child.querySelector(".ins_code").value = element.value.ins_code;
                        child.querySelector(".file_address").value = element.value.file_address;
                    }
                    if (element.value.fathername) {
                        child.querySelector(".fathername").value = element.value.fathername;
                        child.querySelector(".birthcountryId").value = element.value.birthcountryId;
                        child.querySelector(".passportissuecountryId").value = element.value.passportissuecountryId;
                        child.querySelector(".birthcountry").value = element.value.birthcountry;
                        child.querySelector(".passportissuecountry").value = element.value.passportissuecountry;
                        child.querySelector(".passportissuedate").value = element.value.passportissuedate;
                    }
                    if (element.value.passengerType == 0) {
                        child.querySelector(".passengerType").closest(".data-body-container")
                            .querySelector(".data-input").value = "نوزاد";
                    } else if (element.value.passengerType == 1) {
                        child.querySelector(".passengerType").closest(".data-body-container")
                            .querySelector(".data-input").value = "کودک";
                    } else {
                        child.querySelector(".passengerType").closest(".data-body-container")
                            .querySelector(".data-input").value = "بزرگسال";
                    }
                    if (element.value.gender == 0) {
                        child.querySelector(".gender").closest(".data-body-container")
                            .querySelector(".data-input").value = "خانم";
                    } else {
                        child.querySelector(".gender").closest(".data-body-container")
                            .querySelector(".data-input").value = "آقا";
                    }
                    document.querySelector(".form-body-content.passenger").querySelector(
                        ".data-parent-container").insertAdjacentElement('beforeend', child);
                    setLegendText(document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container"));
                }
            }
        }
    } catch (err) {
        console.error('getStorageContractFloating=' + err.lineNumber + ',' + err.message);
    }

}
//  get transfer storage
const getServiceTransferStorage = (element, section, id, serviceIndex) => {
    if (element.value.service) {
        document.querySelector(`.${section}`).querySelector(".service").classList.remove("unvisible")
        document.querySelector(`.${section}`).querySelector(".has-service").querySelector("input[type=checkbox]").checked = true;
        const appended_element = document.querySelector(`.${section}`).querySelector(".service")
            .querySelector(".data-parent-container").querySelector(
                ".fieldset-body-container").innerHTML;
        document.querySelector(`.${section}`).querySelector(".service").querySelector(
            ".data-parent-container").innerHTML = "";
        for (const info of element.value.service.detailsService) {
            const child = document.createElement("fieldset");
            child.className = "fieldset-body-container p-relative dir-rtl";
            child.dataset.index = info.index;
            child.setAttribute("id", `${info.index}-${id}-product`);
            child.innerHTML = appended_element;
            if (info.index > serviceIndex) {
                child.querySelector(".first-legend").classList.remove("add");
                child.querySelector(".first-legend").classList.add("remove");
                child.querySelector(".first-legend").setAttribute(`onclick`,
                    `removeChildSection(this,"fieldset-body-container p-relative dir-rtl")`);
                child.querySelector(".first-legend").innerHTML =
                    `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg>`;
            };
            setInputIndex(child, info.index);
            child.querySelector(".service_type_id")
                .value = 100;
            child.querySelector(".productType")
                .value = 501;
            child.querySelector(".service_type")
                .value = 'خدمات و گشت';
            child.querySelector(".startCity")
                .value = info.startCity;
            child.querySelector(".startCityId").value =
                info.startCityId;
            child.querySelector(
                ".servicename").value = info.servicename;
            child.querySelector(".begindate2")
                .value = info.begindate2;
            child.querySelector(".begindateid2")
                .value = info.begindateid2;
            child.querySelector(".broker")
                .value = info.broker;
            child.querySelector(".brokerid")
                .value = info.brokerid;
            child.querySelector(".exit_time")
                .value = info.exit_time;
            child.querySelector(".exitid")
                .value = info.exitid;
            child.querySelector(".arrival_time")
                .value = info.arrival_time;
            child.querySelector(".arrivalid")
                .value = info.arrivalid;
            child.querySelector(".infant_rules")
                .value = info.infant_rules;
            child.querySelector(".child_rules ")
                .value = info.child_rules;
            document.querySelector(`.${section}`).querySelector(".service").querySelector(
                ".data-parent-container").insertAdjacentElement('beforeend',
                    child);
            setLegendText(document.querySelector(`.${section}`).querySelector(".service").querySelector(".data-parent-container"));

        }
        document.querySelector(`.${section}`).querySelector(".service").querySelectorAll(".check-date-picker").forEach(e => {
            e.classList.add("date-picker-content")

        })
        document.querySelector(`.${section}`).querySelector(".service").querySelectorAll(".check-time-picker").forEach(e => {
            e.classList.add("data-timepicker-container")
        })
        document.querySelector(`.${section}`).querySelector(".service").querySelectorAll("input").forEach(e => {
            if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                e.classList.add("is-required");
            }
        })
    } else {
        document.querySelector(`.${section}`).querySelector(".service").querySelectorAll("input").forEach(e => {
            e.setAttribute("name", "")

        });
    }
    if (element.value.transfer) {
        document.querySelector(`.${section}`).querySelector(".transfer").querySelectorAll(".check-date-picker").forEach(e => {
            e.classList.add("date-picker-content")

        })
        document.querySelector(`.${section}`).querySelector(".transfer").querySelectorAll(".check-time-picker").forEach(e => {
            e.classList.add("data-timepicker-container")
        })
        document.querySelector(`.${section}`).querySelector(".transfer").querySelectorAll("input").forEach(e => {
            if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {

                e.classList.add("is-required");
            }
        })
        document.querySelector(`.${section}`).querySelector(".transfer").classList.remove("unvisible")
        document.querySelector(`.${section}`).querySelector(".transfer-data-container").classList.remove("unvisible")
        document.querySelector(`.${section}`).querySelector(".has-transfer").querySelector("input[type=checkbox]").checked = true;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(
            ".transfer_name").value = element.value.transfer.detailsTransfer[0].transfer_name;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(
            ".transferid").value = element.value.transfer.detailsTransfer[0].transferid;
        if (element.value.transfer.detailsTransfer[0].transferid == 1) {
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".transfercount")
                .value = element.value.transfer.detailsTransfer[0].transfercount;
        } else {
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".transfercount").classList.remove("is-required");
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".transfercount").setAttribute("disabled", true);
        }
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".broker")
            .value = element.value.transfer.detailsTransfer[0].broker;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".brokerid")
            .value = element.value.transfer.detailsTransfer[0].brokerid;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".exit_time")
            .value = element.value.transfer.detailsTransfer[0].exit_time;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".exitid")
            .value = element.value.transfer.detailsTransfer[0].exitid;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".arrival_time")
            .value = element.value.transfer.detailsTransfer[0].arrival_time;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".arrivalid")
            .value = element.value.transfer.detailsTransfer[0].arrivalid;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".infant_rules")
            .value = element.value.transfer.detailsTransfer[0].infant_rules;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".child_rules ")
            .value = element.value.transfer.detailsTransfer[0].child_rules;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".startAirport")
            .value = element.value.transfer.detailsTransfer[0].startAirport;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".startAirportId")
            .value = element.value.transfer.detailsTransfer[0].startAirportId;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".routename")
            .value = element.value.transfer.detailsTransfer[0].routename;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".routeid")
            .value = element.value.transfer.detailsTransfer[0].routeid;

        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".servicename")
            .value = element.value.transfer.detailsTransfer[0].servicename;
        document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".des_transfer")
            .value = element.value.transfer.detailsTransfer[0].des_transfer;


        if (element.value.transfer.detailsTransfer[0].departure_airline) {
            document.querySelector(`.${section}`).querySelector(".transfer-departure-container").classList.remove("unvisible");
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".departure_routecode")
                .value = element.value.transfer.detailsTransfer[0].departure_routecode;
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".departure_airline")
                .value = element.value.transfer.detailsTransfer[0].departure_airline;
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".departure_airlineId")
                .value = element.value.transfer.detailsTransfer[0].departure_airlineId;
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".departure_arrival_time")
                .value = element.value.transfer.detailsTransfer[0].departure_arrival_time;

        } else {
            document.querySelector(`.${section}`).querySelector(".transfer-departure-container").classList.add("unvisible");
            document.querySelector(`.${section}`).querySelector(".transfer-departure-container").querySelectorAll("input").forEach(e => {
                e.setAttribute("name", "")
                if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                    e.classList.remove("is-required");
                }

            });
            document.querySelector(`.${section}`).querySelector(".transfer-departure-container").querySelectorAll(".check-date-picker").forEach(e => {
                e.classList.remove("date-picker-content")

            })
            document.querySelector(`.${section}`).querySelector(".transfer-departure-container").querySelectorAll(".check-time-picker").forEach(e => {
                e.classList.remove("data-timepicker-container")
            })

        }
        if (element.value.transfer.detailsTransfer[0].return_airline) {
            document.querySelector(`.${section}`).querySelector(".transfer-return-container").classList.remove("unvisible");
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".return_routecode")
                .value = element.value.transfer.detailsTransfer[0].return_routecode;
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".return_airline")
                .value = element.value.transfer.detailsTransfer[0].return_airline;
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".return_airlineId")
                .value = element.value.transfer.detailsTransfer[0].return_airlineId;
            document.querySelector(`.${section}`).querySelector(".transfer").querySelector(".return_arrival_time")
                .value = element.value.transfer.detailsTransfer[0].return_arrival_time;

        } else {
            document.querySelector(`.${section}`).querySelector(".transfer-return-container").classList.add("unvisible");
            document.querySelector(`.${section}`).querySelector(".transfer-return-container").querySelectorAll("input").forEach(e => {
                e.setAttribute("name", "")
                if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                    e.classList.remove("is-required");
                }



            });
            document.querySelector(`.${section}`).querySelector(".transfer-return-container").querySelectorAll(".check-date-picker").forEach(e => {
                e.classList.remove("date-picker-content")

            })
            document.querySelector(`.${section}`).querySelector(".transfer-return-container").querySelectorAll(".check-time-picker").forEach(e => {
                e.classList.remove("data-timepicker-container")
            })
        }


    } else {
        document.querySelector(`.${section}`).querySelector(".transfer").querySelectorAll("input").forEach(e => {
            e.setAttribute("name", "")

        });
    }
}
//  next step
const nextStep = (element) => {
    // try {
    if (element.dataset.stepHide == "buyer") {
        if (element.classList.contains("data-body-btn")) {
            element.innerText = "رفتن به مرحله بعد";
        };
        if (document.querySelector(".form-body-content.buyer").querySelector(
            ".validate-alert")) {
            document.querySelector(".form-body-content.buyer").querySelector(
                ".validate-alert")
                .remove();
        };

        var isValid = true;
        document.querySelector(".selected-buyer").querySelectorAll(".is-required").forEach(
            e => {
                if (e.value.length < 1) {
                    e.classList.add("invalid-data");
                    isValid = false;
                } else if (e.classList.contains("notChecked-validate")) {
                    isValid = false;
                } else {
                    e.classList.remove("invalid-data");
                }
            })

        if (isValid) {
            if (document.querySelector(".selected-buyer").querySelectorAll(".check-empty")[0]) {
                document.querySelector(".selected-buyer").querySelectorAll(".check-empty").forEach(e => {
                    if (e.value.length == 0) {
                        e.value = '-'
                    }
                })
            }
            document.querySelector(".selected-buyer").querySelector(".tel").closest(
                ".data-body-container").querySelector(".data-concat").value = document
                    .querySelector(".selected-buyer").querySelector(".telcode").value + document
                        .querySelector(".selected-buyer").querySelector(".tel").value;
            document.querySelector(".selected-buyer").querySelector(".mobile").closest(
                ".data-body-container").querySelector(".data-concat").value = document
                    .querySelector(".selected-buyer").querySelector(".mobilecode").value + document
                        .querySelector(".selected-buyer").querySelector(".mobile").value;
            const buyer = {
                "value": {
                    "name1": `${document.querySelector(".selected-buyer").querySelector(".name1").value}`,
                    "name2": `${document.querySelector(".selected-buyer").querySelector(".name2").value}`,
                    "gender": `${document.querySelector(".selected-buyer").querySelector(".gender") ? document.querySelector(".selected-buyer").querySelector(".gender").value : ''}`,
                    "tel": `${document.querySelector(".selected-buyer").querySelector(".tel").value}`,
                    "telcode": `${document.querySelector(".selected-buyer").querySelector(".telcode").value}`,
                    "mobile": `${document.querySelector(".selected-buyer").querySelector(".mobile").value}`,
                    "mobilecode": `${document.querySelector(".selected-buyer").querySelector(".mobilecode").value}`,
                    "address": `${document.querySelector(".selected-buyer").querySelector(".address").value}`,
                    "email": `${document.querySelector(".selected-buyer").querySelector(".email").value}`,
                    "website": `${document.querySelector(".selected-buyer").querySelector(".website") ? document.querySelector(".selected-buyer").querySelector(".website").value : ''}`,
                    "agencyname": `${document.querySelector(".selected-buyer").querySelector(".agencyname") ? document.querySelector(".selected-buyer").querySelector(".agencyname").value : ''}`,
                    "agencyid": `${document.querySelector(".selected-buyer").querySelector(".agencyid") ? document.querySelector(".selected-buyer").querySelector(".agencyid").value : ''}`,
                    "accounttype": `${document.querySelector(".form-body-content.buyer").querySelector(".accounttype").value}`,
                    "mid": `${document.querySelector(".form-body-content.buyer").querySelector(".mid").value}`,
                    "countryid": `${document.querySelector(".form-body-content.buyer").querySelector(".countryid").value}`,
                    "cityid": `${document.querySelector(".form-body-content.buyer").querySelector(".cityid").value}`,
                },
            };
            localStorage.setItem(`contractFloating_buyer`, JSON.stringify(buyer));
            updateStep(element);
            document.querySelector(".data-body-btn.prev").classList.remove("not-ative");
            document.querySelector(".data-body-btn.prev").setAttribute("onclick",
                "prevStep(this)");
            element.dataset.stepShow = "passenger";
            element.dataset.stepHide = "product";
            document.querySelector(".data-body-btn.cancel").dataset.step = "product";
        } else {
            if (document.querySelector(".form-body-content.buyer").querySelector(
                ".validate-alert")) {
                document.querySelector(".form-body-content.buyer").querySelector(
                    ".validate-alert")
                    .remove();
            };
            document.querySelector(".form-body-content.buyer").querySelector(".data-parent-container").insertAdjacentHTML('beforebegin',
                `<div class="validate-alert">*لطفا اطلاعات را کامل کنید.</div>`
            );
            document.querySelector(".form-body-content.buyer").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });


        }



    } else if (element.dataset.stepHide == "product") {
        if (element.classList.contains("data-body-btn")) {
            element.innerText = "رفتن به مرحله بعد";
        };
        if (document.querySelector(".form-body-content.product").querySelector(
            ".validate-alert")) {
            document.querySelector(".form-body-content.product").querySelector(
                ".validate-alert")
                .remove();
        };

        var isValid = true;
        document.querySelectorAll(".selected-product").forEach(e => {

            if (e.querySelector(".data-timepicker-container")) {
                e.querySelectorAll(".data-timepicker-container").forEach(ie => {
                    if (ie.querySelector(".data-timepicker-content").querySelector("input")) {


                        if (ie.querySelector(".data-timepicker-content").querySelector("input").value.length > 1) {
                            let time = ie.querySelector(".data-timepicker-content").querySelector("input").value;
                            ie.querySelector(".time-string").value = time;
                            time = time.split(":");
                            H = time[0] * 3600;
                            H = parseInt(H)
                            M = time[1] * 60;
                            M = parseInt(M)

                            if (time[2] == undefined) {
                                S = 0
                            } else {
                                S = time[2];
                                S = parseInt(S);
                            }
                            let END = H + M + S;
                            if (ie.querySelector(".time-id")) {
                                ie.querySelector(".time-id").value = END;
                            }

                            ie.querySelector("input").classList.remove(
                                "invalid-data");
                        } else if (!ie.querySelector(".time-string").classList.contains("check-empty")) {
                            ie.querySelector("input").classList.add("invalid-data");
                            isValid = false;
                            console.log('time-id')

                        }
                    }
                })
            };
            if (e.querySelector(".date-picker-content")) {
                e.querySelectorAll(".date-picker-content").forEach(ie => {
                    ie.querySelectorAll(".date-picker-input").forEach(iee => {
                        if (iee.dataset.datepickerSstring) {
                            iee.closest(".data-body-container").querySelector(
                                ".date-string").value = formatDate(iee.dataset
                                    .datepickerSstring);
                            if (iee.closest(".data-body-container").querySelector(
                                ".date-id")) {
                                iee.closest(".data-body-container").querySelector(
                                    ".date-id").value = iee.dataset.datepickerDateid;
                            }

                            iee.classList.remove("invalid-data");
                        } else {
                            if (!iee.closest(".data-body-container").querySelector(".date-string").classList.contains("check-empty")) {
                                iee.classList.add("invalid-data");
                                isValid = false;
                                console.log('2')
                            }

                        }
                    })


                });
            }
            e.querySelectorAll(".is-required").forEach(ie => {
                if (ie.value.length < 1) {
                    ie.classList.add("invalid-data");
                    isValid = false;
                } else if (ie.closest(".data-body-container").querySelector(
                    "input[type=hidden]")) {
                    ie.closest(".data-body-container").querySelectorAll(
                        "input[type=hidden]").forEach(iee => {

                            if (iee.value.length < 1) {
                                ie.classList.add("invalid-data");
                                isValid = false;
                                console.log('3')
                            } else {
                                ie.classList.remove("invalid-data");
                            }
                        })
                } else if (ie.classList.contains("notChecked-validate")) {
                    console.log('4')
                    isValid = false;
                } else {
                    ie.classList.remove("invalid-data");
                }
            });

            if (document.querySelector(".product-service").classList.contains("selected-product")) {
                let indexChecked = 0;
                document.querySelector(".product-service").querySelector(".product-type-content").querySelectorAll("li").forEach(e => {
                    if (e.querySelector("input[type=checkbox]").checked) {
                        indexChecked++;
                    }
                })
                if (indexChecked == 0) {
                    console.log('5')
                    isValid = false;
                }
            }
            const selectedProductIds = e.getAttribute("id");
            const allowedIds = ["290", "251", "139", "501", "249"];
            if (allowedIds.includes(selectedProductIds)) {
                const datePickersChecked = document.querySelector(".selected-product").querySelectorAll(".date-picker-checked");
                datePickersChecked.forEach(datePickerChecked => {
                    if (!datePickerChecked.classList.contains("unvisible")) {

                        const departureDates = datePickerChecked.querySelectorAll(".date-picker-departure .date-picker-input");
                        const destinationDates = datePickerChecked.querySelectorAll(".date-picker-destination .date-picker-input");


                        departureDates.forEach((departureDate, index) => {
                            const destinationDate = destinationDates[index];
                            if (departureDate.getAttribute("data-datepicker-dateid")) {

                                if (
                                    departureDate.getAttribute("data-datepicker-dateid").length > 0 &&
                                    destinationDate.getAttribute("data-datepicker-dateid").length > 0
                                ) {
                                    const departureDateId = parseInt(departureDate.getAttribute("data-datepicker-dateid"));
                                    const destinationDateId = parseInt(destinationDate.getAttribute("data-datepicker-dateid"));

                                    if (departureDateId > destinationDateId) {
                                        console.log(departureDateId)
                                        console.log(destinationDateId)
                                        departureDate.classList.add("invalid-data");
                                        destinationDate.classList.add("invalid-data");
                                        datePickerChecked.closest(".selected-product").classList.add("invalid-datePicker");
                                        console.log('6')
                                        isValid = false;
                                    } else {
                                        departureDate.classList.remove("invalid-data");
                                        destinationDate.classList.remove("invalid-data");
                                        datePickerChecked.closest(".selected-product").classList.remove("invalid-datePicker");
                                    }
                                }
                            }
                        });


                    }
                })




            }
            if (selectedProductIds === "249") {
                // Find date-picker-checked inside .flight
                const flightDatePickers = document.querySelectorAll(".selected-product .flight .date-picker-checked");

                let flightMinDate = Infinity, flightMaxDate = -Infinity;

                flightDatePickers.forEach(datePicker => {
                    const departureInput = datePicker.querySelector(".date-picker-departure .date-picker-input");
                    const destinationInput = datePicker.querySelector(".date-picker-destination .date-picker-input");

                    if (departureInput && destinationInput) {
                        const departureDateId = parseInt(departureInput.getAttribute("data-datepicker-dateid"));
                        const destinationDateId = parseInt(destinationInput.getAttribute("data-datepicker-dateid"));

                        if (!isNaN(departureDateId) && !isNaN(destinationDateId)) {
                            flightMinDate = Math.min(flightMinDate, departureDateId);
                            flightMaxDate = Math.max(flightMaxDate, destinationDateId);
                        }
                    }
                });

                // If we found valid dates in .flight, check other date-picker-checked elements
                if (flightMinDate !== Infinity && flightMaxDate !== -Infinity) {
                    const allDatePickers = document.querySelectorAll(".selected-product .date-picker-checked");

                    allDatePickers.forEach(datePicker => {
                        if (!datePicker.closest(".flight")) { // Ignore those inside .flight
                            const departureInput = datePicker.querySelector(".date-picker-departure .date-picker-input");
                            const destinationInput = datePicker.querySelector(".date-picker-destination .date-picker-input");

                            if (departureInput && destinationInput) {
                                const departureDateId = parseInt(departureInput.getAttribute("data-datepicker-dateid"));
                                const destinationDateId = parseInt(destinationInput.getAttribute("data-datepicker-dateid"));
                                if (!isNaN(departureDateId) && !isNaN(destinationDateId)) {
                                    if (departureDateId < flightMinDate || destinationDateId > flightMaxDate) {
                                        departureInput.classList.add("invalid-data");
                                        destinationInput.classList.add("invalid-data");
                                        datePicker.closest(".selected-product").classList.add("invalid-tourDatePicker");
                                        isValid = false;
                                    } else {
                                        departureInput.classList.remove("invalid-data");
                                        destinationInput.classList.remove("invalid-data");
                                        datePicker.closest(".selected-product").classList.remove("invalid-tourDatePicker");
                                    }
                                }
                            }
                        }
                    });
                }
            }


        })

        if (isValid) {
            if (document.querySelector(".selected-product").querySelectorAll(".check-empty")[0]) {
                document.querySelector(".selected-product").querySelectorAll(".check-empty").forEach(e => {
                    if (e.value.length == 0) {
                        e.value = '-'
                    }
                })
            }

            const products = new Array();
            document.querySelectorAll(".selected-product").forEach(e => {

                const product = {
                    "value": new Object(),
                };
                product["value"]["productType"] = e.getAttribute("id");
                document.querySelector(".form-body-content.financial").setAttribute("data-financialtype", e.getAttribute("id"));
                resetPassengerForm('room-number-container'); resetPassengerForm('insurance-info-container'); resetPassengerForm('ticket-info-container'); resetPassengerForm('visa-info-container'); resetPassengerForm('visa-info-items');
                if (e.getAttribute("id") == 291 || e.getAttribute("id") == 290 || e.getAttribute("id") == 249) {
                    document.querySelectorAll(".ticket-info-container").forEach(e => {
                        e.classList.remove("unvisible");
                        if (e.querySelector(".data-input")) {
                            e.querySelector(".data-input").setAttribute("data-name", e.querySelector(".data-input").getAttribute("data-name").replace(1, e.closest(".fieldset-body-container").getAttribute("data-index")))
                            e.querySelector(".data-input").setAttribute("name", e.querySelector(".data-input").getAttribute("data-name"));
                        }

                    })
                }
                if (e.getAttribute("id") == 291) {


                    product["value"]["begindate"] = e.querySelector(".begindate").value;
                    product["value"]["begindateid"] = e.querySelector(".begindateid")
                        .value;
                    product["value"]["classname"] = e.querySelector(".classname").value;
                    product["value"]["isSystemFlight"] = e.querySelector(".isSystemFlight").value;
                    product["value"]["cabin_bar"] = e.querySelector(".cabin_bar").value;
                    product["value"]["cabin_unit"] = e.querySelector(".cabin_bar").nextElementSibling.value;
                    product["value"]["checked_bar"] = e.querySelector(".checked_bar")
                        .value;
                    product["value"]["checked_unit"] = e.querySelector(".checked_bar").nextElementSibling
                        .value;
                    product["value"]["refnumber"] = e.querySelector(".refnumber")
                        .value;
                    const details = new Array();
                    let index = 1;
                    e.querySelector(".data-parent-container").querySelectorAll(
                        ".fieldset-body-container").forEach(ie => {
                            const info = new Object();
                            info.index = index;

                            info.startAirport = ie.querySelector(".startAirport")
                                .value;
                            info.startAirportId = ie.querySelector(
                                ".startAirportId").value;
                            info.endAirport = ie.querySelector(".endAirport").value;
                            info.endAirportId = ie.querySelector(".endAirportId")
                                .value;
                            info.airlineId = ie.querySelector(".airlineId").value;
                            info.airline = ie.querySelector(".airline").value;
                            info.airlineImage = ie.querySelector(".airlineImage")
                                .value;
                            info.airplane = ie.querySelector(".airplane").value;
                            info.flightNumber = ie.querySelector(".flightNumber")
                                .value;
                            info.timing = ie.querySelector(".timing").value;
                            info.exit_time = ie.querySelector(".exit_time").value;
                            info.exitid = ie.querySelector(".exitid").value;
                            info.arrival_time = ie.querySelector(".arrival_time")
                                .value;
                            info.arrivalid = ie.querySelector(".arrivalid").value;
                            info.userday = ie.querySelector(".userday").value;
                            info.stoptime = ie.querySelector(".stoptime").value;
                            info.infant_rules = ie.querySelector(".infant_rules")
                                .value;
                            info.child_rules = ie.querySelector(".child_rules")
                                .value;
                            details.push(info)
                            index++;

                        })
                    product["value"]["details"] = details
                    document.querySelector(".room-info-container").classList.add("unvisible");


                } else if (e.getAttribute("id") == 290) {

                    const departure = new Object();
                    const destination = new Object();
                    departure["begindate"] = e.querySelector(".departure").querySelector(".begindate").value;
                    departure["begindateid"] = e.querySelector(".departure").querySelector(".begindateid")
                        .value;
                    departure["classname"] = e.querySelector(".departure").querySelector(".classname").value;
                    departure["isSystemFlight"] = e.querySelector(".departure").querySelector(".isSystemFlight").value;
                    departure["cabin_bar"] = e.querySelector(".departure").querySelector(".cabin_bar").value;
                    departure["cabin_unit"] = e.querySelector(".departure").querySelector(".cabin_bar").nextElementSibling.value;
                    departure["checked_bar"] = e.querySelector(".departure").querySelector(".checked_bar")
                        .value;
                    departure["checked_unit"] = e.querySelector(".departure").querySelector(".checked_bar").nextElementSibling
                        .value;
                    departure["refnumber"] = e.querySelector(".departure").querySelector(".refnumber")
                        .value;
                    destination["begindate"] = e.querySelector(".destination").querySelector(".begindate").value;
                    destination["begindateid"] = e.querySelector(".destination").querySelector(".begindateid")
                        .value;
                    destination["classname"] = e.querySelector(".destination").querySelector(".classname").value;
                    destination["isSystemFlight"] = e.querySelector(".destination").querySelector(".isSystemFlight").value;
                    destination["cabin_bar"] = e.querySelector(".destination").querySelector(".cabin_bar").value;
                    destination["checked_bar"] = e.querySelector(".destination").querySelector(".checked_bar")
                        .value;
                    destination["cabin_unit"] = e.querySelector(".destination").querySelector(".cabin_bar").nextElementSibling.value;
                    destination["checked_unit"] = e.querySelector(".destination").querySelector(".checked_bar").nextElementSibling
                        .value;
                    destination["refnumber"] = e.querySelector(".destination").querySelector(".refnumber")
                        .value;

                    const detailsDeparture = new Array();
                    const detailsDestination = new Array();
                    let indexDep = 1;
                    let indexDes = 1;
                    e.querySelector(".departure").querySelector(".data-parent-container").querySelectorAll(
                        ".fieldset-body-container").forEach(ie => {
                            const info = new Object();
                            info.index = indexDep;

                            info.startAirport = ie.querySelector(".startAirport")
                                .value;
                            info.startAirportId = ie.querySelector(
                                ".startAirportId").value;
                            info.endAirport = ie.querySelector(".endAirport").value;
                            info.endAirportId = ie.querySelector(".endAirportId")
                                .value;
                            info.airlineId = ie.querySelector(".airlineId").value;
                            info.airline = ie.querySelector(".airline").value;
                            info.airlineImage = ie.querySelector(".airlineImage")
                                .value;
                            info.airplane = ie.querySelector(".airplane").value;
                            info.flightNumber = ie.querySelector(".flightNumber")
                                .value;
                            info.timing = ie.querySelector(".timing").value;
                            info.exit_time = ie.querySelector(".exit_time").value;
                            info.exitid = ie.querySelector(".exitid").value;
                            info.arrival_time = ie.querySelector(".arrival_time")
                                .value;
                            info.arrivalid = ie.querySelector(".arrivalid").value;
                            info.userday = ie.querySelector(".userday").value;
                            info.stoptime = ie.querySelector(".stoptime").value;
                            info.infant_rules = ie.querySelector(".infant_rules")
                                .value;
                            info.child_rules = ie.querySelector(".child_rules")
                                .value;
                            detailsDeparture.push(info);
                            indexDep++;


                        })
                    e.querySelector(".destination").querySelector(".data-parent-container").querySelectorAll(
                        ".fieldset-body-container").forEach(ie => {
                            const info = new Object();
                            info.index = indexDes;

                            info.startAirport = ie.querySelector(".startAirport")
                                .value;
                            info.startAirportId = ie.querySelector(
                                ".startAirportId").value;
                            info.endAirport = ie.querySelector(".endAirport").value;
                            info.endAirportId = ie.querySelector(".endAirportId")
                                .value;
                            info.airlineId = ie.querySelector(".airlineId").value;
                            info.airline = ie.querySelector(".airline").value;
                            info.airlineImage = ie.querySelector(".airlineImage")
                                .value;
                            info.airplane = ie.querySelector(".airplane").value;
                            info.flightNumber = ie.querySelector(".flightNumber")
                                .value;
                            info.timing = ie.querySelector(".timing").value;
                            info.exit_time = ie.querySelector(".exit_time").value;
                            info.exitid = ie.querySelector(".exitid").value;
                            info.arrival_time = ie.querySelector(".arrival_time")
                                .value;
                            info.arrivalid = ie.querySelector(".arrivalid").value;
                            info.userday = ie.querySelector(".userday").value;
                            info.stoptime = ie.querySelector(".stoptime").value;
                            info.infant_rules = ie.querySelector(".infant_rules")
                                .value;
                            info.child_rules = ie.querySelector(".child_rules")
                                .value;
                            detailsDestination.push(info);
                            indexDes++;


                        })
                    departure["detailsDeparture"] = detailsDeparture;
                    destination["detailsDestination"] = detailsDestination;
                    product["value"]["departure"] = departure;
                    product["value"]["destination"] = destination;
                    document.querySelector(".room-info-container").classList.add("unvisible");

                } else if (e.getAttribute("id") == 251) {
                    if (!e.querySelector(".visa").classList.contains("unvisible")) {
                        const visa = new Object();
                        const visaParent = e.querySelector(".visa")
                        visa["begindate"] = visaParent.querySelector(".begindate").value;
                        visa["begindateid"] = visaParent.querySelector(".begindateid")
                            .value;

                        visa["startCountry"] = visaParent.querySelector(".startCountry").value;
                        visa["startCountryId"] = visaParent.querySelector(".startCountryId").value;
                        visa["visaname"] = visaParent.querySelector(".visaname").value;
                        visa["broker"] = visaParent.querySelector(".broker").value;
                        visa["brokerid"] = visaParent.querySelector(".brokerid").value;
                        visa["type"] = visaParent.querySelector(".type").value;
                        visa["visit_log"] = visaParent.querySelector(".visit_log").value;
                        visa["application"] = visaParent.querySelector(".application").value;
                        visa["time"] = visaParent.querySelector(".time").value;
                        visa["months"] = visaParent.querySelector(".months").value;
                        visa["infant_rules"] = visaParent.querySelector(".infant_rules").value;
                        visa["child_rules"] = visaParent.querySelector(".child_rules").value;
                        product["value"]["visa"] = visa;

                    }
                    setServiceTransferStorage(e, 2, 3, product);
                    const hotelParent = e.querySelector(".hotel")
                    product["value"]["startCity"] = hotelParent.querySelector(".startCity").value;
                    product["value"]["startCityId"] = hotelParent.querySelector(".startCityId").value;
                    product["value"]["hotelname"] = hotelParent.querySelector(".hotelname")
                        .value;
                    product["value"]["hotelid"] = hotelParent.querySelector(".hotelid")
                        .value;
                    product["value"]["star"] = hotelParent.querySelector(".star")
                        .value;
                    product["value"]["enddate"] = hotelParent.querySelector(".enddate")
                        .value;
                    product["value"]["enddateid"] = hotelParent.querySelector(".enddateid")
                        .value;
                    product["value"]["begindate"] = hotelParent.querySelector(".begindate")
                        .value;
                    product["value"]["begindateid"] = hotelParent.querySelector(".begindateid")
                        .value;
                    product["value"]["exit_time"] = hotelParent.querySelector(".exit_time")
                        .value;
                    product["value"]["exitid"] = hotelParent.querySelector(".exitid")
                        .value;
                    product["value"]["arrival_time"] = hotelParent.querySelector(".arrival_time")
                        .value;
                    product["value"]["arrivalid"] = hotelParent.querySelector(".arrivalid")
                        .value;

                    product["value"]["broker"] = hotelParent.querySelector(".broker")
                        .value;
                    product["value"]["brokerid"] = hotelParent.querySelector(".brokerid")
                        .value;
                    product["value"]["refnumber"] = hotelParent.querySelector(".refnumber")
                        .value;
                    const details = new Array();
                    let roomNumber = "";
                    let index = 1;
                    hotelParent.querySelector(".data-parent-container").querySelectorAll(
                        ".fieldset-body-container").forEach(ie => {
                            const info = new Object();
                            info.index = index;
                            info.roomname = ie.querySelector(".roomname")
                                .value;
                            info.roomid = ie.querySelector(".roomid")
                                .value;
                            info.onrequest = ie.querySelector(
                                ".onrequest").value;
                            info.services = ie.querySelector(".services").value;
                            info.viewname = ie.querySelector(".viewname")
                                .value;
                            info.infant_rules = ie.querySelector(".infant_rules")
                                .value;
                            info.child_rules = ie.querySelector(".child_rules")
                                .value;
                            info.childWo_rules = ie.querySelector(".childWo_rules")
                                .value;
                            details.push(info);

                            switch (parseInt(info.roomid)) {
                                case 1:
                                    room_index = "اتاق اول";
                                    break;
                                case 2:
                                    room_index = "اتاق دوم";
                                    break;
                                case 3:
                                    room_index = "اتاق سوم";
                                    break;
                                case 4:
                                    room_index = "اتاق چهارم";
                                    break;
                                case 5:
                                    room_index = "اتاق پنجم";
                                    break;
                                case 6:
                                    room_index = "اتاق ششم";
                                    break;
                                case 7:
                                    room_index = "اتاق هفتم";
                                    break;
                                case 8:
                                    room_index = "اتاق هشتم";
                                    break;
                                case 9:
                                    room_index = "اتاق نهم";
                                    break;
                            };
                            roomNumber += `<li data-id="${info.roomid}" onclick="selectDropItem(this)">${room_index}</li>`;
                            index++;
                        })
                    product["value"]["details"] = details;
                    document.querySelectorAll(".room-number-container").forEach(e => {
                        e.style.display = "flex";
                        e.querySelector(".drop-item").innerHTML = roomNumber;
                        e.querySelector(".data-input").removeAttribute("disabled");
                        e.querySelector(".data-id").setAttribute("name", e.querySelector(".data-id").getAttribute("data-name"))
                        e.querySelector(".data-input").classList.add("is-required");
                        e.classList.remove("disabled-data-body");


                    })
                    document.querySelector(".room-info-container").classList.remove("unvisible");
                } else if (e.getAttribute("id") == 249) {
                    if (!e.querySelector(".insurance").classList.contains("unvisible")) {
                        const insurance = new Object();
                        insurance["startCountry"] = e.querySelector(".insurance").querySelector(".startCountry").value;
                        insurance["startCountryId"] = e.querySelector(".insurance").querySelector(".startCountryId")
                            .value;
                        insurance["insurancename"] = e.querySelector(".insurance").querySelector(".insurancename").value;
                        product["value"]["insurance"] = insurance;
                        document.querySelectorAll(".insurance-info-container").forEach(e => {
                            e.classList.remove("unvisible");
                            if (e.querySelector(".data-input")) {
                                e.querySelector(".data-input").setAttribute("data-name", e.querySelector(".data-input").getAttribute("data-name").replace(1, e.closest(".fieldset-body-container").getAttribute("data-index")))
                                e.querySelector(".data-input").setAttribute("name", e.querySelector(".data-input").getAttribute("data-name"));

                            }

                        })
                    } else {
                        document.querySelectorAll(".insurance-info-container").forEach(e => {
                            e.classList.add("unvisible");
                            if (e.querySelector(".data-input")) {
                                e.querySelector(".data-input").setAttribute("name", "");

                            }

                        })
                    }
                    if (!e.querySelector(".visa").classList.contains("unvisible")) {
                        const visa = new Object();
                        const detailsVisa = new Array();
                        e.querySelector(".data-parent-container").querySelectorAll(
                            ".fieldset-body-container").forEach(ie => {
                                const info = new Object();
                                info.index = ie.dataset.index;
                                info.begindate = ie.querySelector(".begindate")
                                    .value;
                                info.begindateid = ie.querySelector(".begindateid")
                                    .value;
                                info.visaname = ie.querySelector(".visaname")
                                    .value;
                                info.broker = ie.querySelector(".broker")
                                    .value;
                                info.brokerid = ie.querySelector(".brokerid")
                                    .value;
                                info.type = ie.querySelector(".type")
                                    .value;
                                info.visit_log = ie.querySelector(".visit_log")
                                    .value;
                                info.application = ie.querySelector(".application")
                                    .value;
                                info.time = ie.querySelector(".time")
                                    .value;
                                info.months = ie.querySelector(".months")
                                    .value;
                                info.child_rules = ie.querySelector(".child_rules")
                                    .value;
                                info.infant_rules = ie.querySelector(".infant_rules")
                                    .value;
                                info.startCountry = ie.querySelector(
                                    ".startCountry").value;
                                info.startCountryId = ie.querySelector(".startCountryId").value;
                                detailsVisa.push(info);
                            })
                        visa["detailsVisa"] = detailsVisa;
                        product["value"]["visa"] = visa;
                    }
                    setServiceTransferStorage(e, 5, 10, product);


                    const flight = new Object();
                    const departure = new Object();
                    const destination = new Object();
                    departure["begindate"] = e.querySelector(".departure").querySelector(".begindate").value;
                    departure["begindateid"] = e.querySelector(".departure").querySelector(".begindateid")
                        .value;
                    departure["classname"] = e.querySelector(".departure").querySelector(".classname").value;
                    departure["isSystemFlight"] = e.querySelector(".departure").querySelector(".isSystemFlight").value;
                    departure["cabin_bar"] = e.querySelector(".departure").querySelector(".cabin_bar").value;
                    departure["checked_bar"] = e.querySelector(".departure").querySelector(".checked_bar")
                        .value;
                    departure["cabin_unit"] = e.querySelector(".departure").querySelector(".cabin_bar").nextElementSibling.value;
                    departure["checked_unit"] = e.querySelector(".departure").querySelector(".checked_bar").nextElementSibling
                        .value;
                    departure["refnumber"] = e.querySelector(".departure").querySelector(".refnumber")
                        .value;
                    destination["begindate"] = e.querySelector(".destination").querySelector(".begindate").value;
                    destination["begindateid"] = e.querySelector(".destination").querySelector(".begindateid")
                        .value;
                    destination["classname"] = e.querySelector(".destination").querySelector(".classname").value;
                    destination["isSystemFlight"] = e.querySelector(".destination").querySelector(".isSystemFlight").value;
                    destination["cabin_bar"] = e.querySelector(".destination").querySelector(".cabin_bar").value;
                    destination["checked_bar"] = e.querySelector(".destination").querySelector(".checked_bar")
                        .value;
                    destination["cabin_unit"] = e.querySelector(".destination").querySelector(".cabin_bar").nextElementSibling.value;
                    destination["checked_unit"] = e.querySelector(".destination").querySelector(".checked_bar").nextElementSibling
                        .value;
                    destination["refnumber"] = e.querySelector(".destination").querySelector(".refnumber")
                        .value;
                    const detailsDeparture = new Array();
                    const detailsDestination = new Array();
                    let indexDep = 1;
                    let indexDes = 1;
                    let indexHotel = 6;
                    e.querySelector(".departure").querySelector(".data-parent-container").querySelectorAll(
                        ".fieldset-body-container").forEach(ie => {
                            const info = new Object();
                            info.index = indexDep;

                            info.startAirport = ie.querySelector(".startAirport")
                                .value;
                            info.startAirportId = ie.querySelector(
                                ".startAirportId").value;
                            info.endAirport = ie.querySelector(".endAirport").value;
                            info.endAirportId = ie.querySelector(".endAirportId")
                                .value;
                            info.airlineId = ie.querySelector(".airlineId").value;
                            info.airline = ie.querySelector(".airline").value;
                            info.airlineImage = ie.querySelector(".airlineImage")
                                .value;
                            info.airplane = ie.querySelector(".airplane").value;
                            info.flightNumber = ie.querySelector(".flightNumber")
                                .value;
                            info.timing = ie.querySelector(".timing").value;
                            info.exit_time = ie.querySelector(".exit_time").value;
                            info.exitid = ie.querySelector(".exitid").value;
                            info.arrival_time = ie.querySelector(".arrival_time")
                                .value;
                            info.arrivalid = ie.querySelector(".arrivalid").value;
                            info.userday = ie.querySelector(".userday").value;
                            info.stoptime = ie.querySelector(".stoptime").value;
                            info.infant_rules = ie.querySelector(".infant_rules")
                                .value;
                            info.child_rules = ie.querySelector(".child_rules")
                                .value;
                            detailsDeparture.push(info);
                            indexDep++;

                        })
                    e.querySelector(".destination").querySelector(".data-parent-container").querySelectorAll(
                        ".fieldset-body-container").forEach(ie => {
                            const info = new Object();
                            info.index = indexDes;

                            info.startAirport = ie.querySelector(".startAirport")
                                .value;
                            info.startAirportId = ie.querySelector(
                                ".startAirportId").value;
                            info.endAirport = ie.querySelector(".endAirport").value;
                            info.endAirportId = ie.querySelector(".endAirportId")
                                .value;
                            info.airlineId = ie.querySelector(".airlineId").value;
                            info.airline = ie.querySelector(".airline").value;
                            info.airlineImage = ie.querySelector(".airlineImage")
                                .value;
                            info.airplane = ie.querySelector(".airplane").value;
                            info.flightNumber = ie.querySelector(".flightNumber")
                                .value;
                            info.timing = ie.querySelector(".timing").value;
                            info.exit_time = ie.querySelector(".exit_time").value;
                            info.exitid = ie.querySelector(".exitid").value;
                            info.arrival_time = ie.querySelector(".arrival_time")
                                .value;
                            info.arrivalid = ie.querySelector(".arrivalid").value;
                            info.userday = ie.querySelector(".userday").value;
                            info.stoptime = ie.querySelector(".stoptime").value;
                            info.infant_rules = ie.querySelector(".infant_rules")
                                .value;
                            info.child_rules = ie.querySelector(".child_rules")
                                .value;
                            detailsDestination.push(info);
                            indexDes++;

                        })
                    departure["detailsDeparture"] = detailsDeparture;
                    destination["detailsDestination"] = detailsDestination;
                    flight["departure"] = departure;
                    flight["destination"] = destination;
                    product["value"]["flight"] = flight;
                    const hotels = new Array();
                    let roomNumber = "";
                    e.querySelectorAll(".hotel").forEach(ie => {
                        const hotel = new Object();
                        hotel.index = indexHotel;
                        hotel["startCity"] = ie.querySelector(".startCity").value;
                        hotel["startCityId"] = ie.querySelector(".startCityId").value;
                        hotel["hotelname"] = ie.querySelector(".hotelname")
                            .value;
                        hotel["hotelid"] = ie.querySelector(".hotelid")
                            .value;
                        hotel["star"] = ie.querySelector(".star")
                            .value;
                        hotel["enddate"] = ie.querySelector(".enddate")
                            .value;
                        hotel["enddateid"] = ie.querySelector(".enddateid")
                            .value;
                        hotel["begindate"] = ie.querySelector(".begindate")
                            .value;
                        hotel["begindateid"] = ie.querySelector(".begindateid")
                            .value;
                        hotel["exit_time"] = ie.querySelector(".exit_time")
                            .value;
                        hotel["exitid"] = ie.querySelector(".exitid")
                            .value;
                        hotel["arrival_time"] = ie.querySelector(".arrival_time")
                            .value;
                        hotel["arrivalid"] = ie.querySelector(".arrivalid")
                            .value;

                        hotel["broker"] = ie.querySelector(".broker")
                            .value;
                        hotel["brokerid"] = ie.querySelector(".brokerid")
                            .value;
                        hotel["refnumber"] = ie.querySelector(".refnumber")
                            .value;
                        const details = new Array();

                        let index = 1;
                        ie.querySelector(".data-parent-container").querySelectorAll(
                            ".fieldset-body-container").forEach(iee => {

                                const info = new Object();
                                info.index = index;
                                info.roomname = iee.querySelector(".roomname")
                                    .value;
                                info.roomid = iee.querySelector(".roomid")
                                    .value;
                                info.onrequest = iee.querySelector(
                                    ".onrequest").value;
                                info.services = iee.querySelector(".services").value;
                                info.viewname = iee.querySelector(".viewname")
                                    .value;
                                info.infant_rules = iee.querySelector(".infant_rules")
                                    .value;
                                info.child_rules = iee.querySelector(".child_rules")
                                    .value;
                                info.childWo_rules = iee.querySelector(".childWo_rules")
                                    .value;
                                details.push(info);
                                switch (parseInt(info.roomid)) {
                                    case 1:
                                        room_index = "اتاق اول";
                                        break;
                                    case 2:
                                        room_index = "اتاق دوم";
                                        break;
                                    case 3:
                                        room_index = "اتاق سوم";
                                        break;
                                    case 4:
                                        room_index = "اتاق چهارم";
                                        break;
                                    case 5:
                                        room_index = "اتاق پنجم";
                                        break;
                                    case 6:
                                        room_index = "اتاق ششم";
                                        break;
                                    case 7:
                                        room_index = "اتاق هفتم";
                                        break;
                                    case 8:
                                        room_index = "اتاق هشتم";
                                        break;
                                    case 9:
                                        room_index = "اتاق نهم";
                                        break;
                                };
                                roomNumber += `<li data-id="${info.roomid}" onclick="selectDropItem(this)">${room_index}<span class="space">-</span><span>${info.roomname}</span></li>`;
                                index++;
                            })
                        hotel["details"] = details;
                        hotels.push(hotel);
                        indexHotel++;
                    })
                    product["value"]["hotel"] = hotels;
                    document.querySelectorAll(".room-number-container").forEach(e => {
                        e.style.display = "flex";
                        e.querySelector(".drop-item").innerHTML = roomNumber;
                        e.querySelector(".data-input").removeAttribute("disabled");
                        e.querySelector(".data-id").setAttribute("name", e.querySelector(".data-id").getAttribute("data-name"))
                        e.querySelector(".data-input").classList.add("is-required")
                        e.classList.remove("disabled-data-body");
                    });
                    document.querySelector(".room-info-container").classList.remove("unvisible");



                } else if (e.getAttribute("id") == 139) {
                    const details = new Array();
                    let index = 1;
                    e.querySelector(".data-parent-container").querySelectorAll(
                        ".fieldset-body-container").forEach(ie => {
                            const info = new Object();
                            info.index = index;
                            info.begindate = ie.querySelector(".begindate")
                                .value;
                            info.begindateid = ie.querySelector(".begindateid")
                                .value;
                            info.enddate = ie.querySelector(".enddate")
                                .value;
                            info.enddateid = ie.querySelector(".enddateid")
                                .value;
                            info.startCountry = ie.querySelector(
                                ".startCountry").value;
                            info.startCountryId = ie.querySelector(".startCountryId").value;
                            info.insurancename = ie.querySelector(".insurancename")
                                .value;
                            details.push(info);

                            index++;
                        })
                    product["value"]["details"] = details;

                    document.querySelectorAll(".insurance-info-container").forEach(e => {
                        e.classList.remove("unvisible");
                        if (e.querySelector(".data-input")) {
                            e.querySelector(".data-input").setAttribute("data-name", e.querySelector(".data-input").getAttribute("data-name").replace("1", e.closest(".fieldset-body-container").getAttribute("data-index")))
                            e.querySelector(".data-input").setAttribute("name", e.querySelector(".data-input").getAttribute("data-name"));
                        }

                    })
                    checkIsInternal(
                        e.querySelector(".data-parent-container").querySelectorAll(".fieldset-body-container")[0].querySelector(".startCountryId").value
                    )

                } else if (e.getAttribute("id") == 250) {
                    product["value"]["begindate"] = e.querySelector(".begindate").value;
                    product["value"]["begindateid"] = e.querySelector(".begindateid")
                        .value;

                    product["value"]["startCountry"] = e.querySelector(".startCountry").value;
                    product["value"]["startCountryId"] = e.querySelector(".startCountryId").value;
                    product["value"]["visaname"] = e.querySelector(".visaname").value;
                    product["value"]["broker"] = e.querySelector(".broker").value;
                    product["value"]["brokerid"] = e.querySelector(".brokerid").value;
                    product["value"]["type"] = e.querySelector(".type").value;
                    product["value"]["visit_log"] = e.querySelector(".visit_log").value;
                    product["value"]["application"] = e.querySelector(".application").value;
                    product["value"]["time"] = e.querySelector(".time").value;
                    product["value"]["months"] = e.querySelector(".months").value;
                    product["value"]["infant_rules"] = e.querySelector(".infant_rules").value;
                    product["value"]["child_rules"] = e.querySelector(".child_rules").value;
                    document.querySelectorAll(".visa-info-container").forEach(e => {
                        e.classList.remove("unvisible");
                        document.querySelector(".visa-warning").classList.remove("unvisible");
                        $bc.setSource("cms.doc", true);
                        $bc.setSource("cms.visa", true);
                        if (e.querySelector(".data-input")) {

                            if (e.querySelector(".data-input").getAttribute("data-name")) {
                                e.querySelector(".data-input").setAttribute("data-name", e.querySelector(".data-input").getAttribute("data-name").replace(1, e.closest(".fieldset-body-container").getAttribute("data-index")))
                                e.querySelector(".data-input").setAttribute("name", e.querySelector(".data-input").getAttribute("data-name"));
                            }
                            if (e.querySelector(".data-id")) {
                                e.querySelector(".data-id").setAttribute("data-name", e.querySelector(".data-id").getAttribute("data-name").replace(1, e.closest(".fieldset-body-container").getAttribute("data-index")))
                                e.querySelector(".data-id").setAttribute("name", e.querySelector(".data-id").getAttribute("data-name"));
                            }




                            e.querySelector(".data-input").classList.add("is-required")

                        }

                    })

                    checkIsInternal(
                        e.querySelector(".startCountryId").value
                    )


                } else if (e.getAttribute("id") == 501) {
                    setServiceTransferStorage(e, 1, 2, product);

                }


                products.push(product)
            })
            localStorage.setItem(`contractFloating_product`, JSON.stringify(products));
            updateStep(element);
            element.dataset.stepShow = "financial";
            element.dataset.stepHide = "passenger";
            document.querySelector(".data-body-btn.cancel").dataset.step = "passenger";
        } else {
            if (document.querySelector(".form-body-content.product").querySelector(
                ".validate-alert")) {
                document.querySelector(".form-body-content.product").querySelector(
                    ".validate-alert")
                    .remove();
            };
            document.querySelector(".product-onewayFilght").insertAdjacentHTML('beforebegin',
                `<div class="validate-alert">*لطفا اطلاعات را کامل کنید.</div>`
            );
            if (document.querySelector(".selected-product").classList.contains("invalid-datePicker")) {
                document.querySelector(".product-onewayFilght").insertAdjacentHTML('beforebegin',
                    `<div class="validate-alert">*لطفا تاریخ های انتخابی را بررسی کنید .</div>`
                );
            }
            if (document.querySelector(".selected-product").classList.contains("invalid-tourDatePicker")) {
                document.querySelector(".product-onewayFilght").insertAdjacentHTML('beforebegin',
                    `<div class="validate-alert">*لطفا تاریخ های انتخابی را براساس تاریخ پرواز بررسی کنید .</div>`
                );
            }

            document.querySelector(".product-onewayFilght").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

        }



    } else if (element.dataset.stepHide == "passenger") {
        if (element.classList.contains("data-body-btn")) {
            element.innerText = "رفتن به مرحله بعد";
        };
        if (document.querySelector(".form-body-content.passenger").querySelector(
            ".validate-alert")) {
            document.querySelector(".form-body-content.passenger").querySelectorAll(
                ".validate-alert").forEach(e => {
                    e.remove();
                });
        };
        var isValid = true;
        document.querySelector(".form-body-content.passenger").querySelectorAll(
            ".fieldset-body-container").forEach(e => {
                e.querySelectorAll(".is-required").forEach(ie => {
                    if (ie.value.length < 1) {
                        ie.classList.add("invalid-data");
                        isValid = false;
                    } else if (ie.closest(".data-body-container").querySelector(
                        "input[type=hidden]")) {
                        ie.closest(".data-body-container").querySelectorAll(
                            "input[type=hidden]").forEach(iee => {
                                if (iee.value.length < 1) {
                                    ie.classList.add("invalid-data");
                                    isValid = false;
                                } else {
                                    ie.classList.remove("invalid-data");
                                }
                            })
                    } else if (ie.classList.contains("notChecked-validate")) {
                        isValid = false;
                    } else {
                        ie.classList.remove("invalid-data");
                    }
                })


                if (document.querySelector(".form-body-content.passenger").querySelector(
                    ".passportexpiration-validate")) {
                    document.querySelector(".form-body-content.passenger").querySelectorAll(
                        ".passportexpiration-validate").forEach(e => {
                            e.remove();
                        });
                };
                if (document.querySelector(".form-body-content.passenger").querySelector(
                    ".birthday-validate")) {
                    document.querySelector(".form-body-content.passenger").querySelectorAll(
                        ".birthday-validate").forEach(e => {
                            e.remove();
                        });
                };
                if (document.querySelector(".form-body-content.passenger").querySelector(
                    ".siblings-validate")) {
                    document.querySelector(".form-body-content.passenger").querySelectorAll(
                        ".siblings-validate").forEach(e => {
                            e.remove();
                        });
                };
                if (e.querySelectorAll(".visa-info-container")[0]) {
                    if (!e.querySelectorAll(".visa-info-container")[0].classList.contains("unvisible")) {
                        if (e.getElementsByClassName("upload-item").length == 1) {
                            e.querySelector(".api-doc").classList.add("invalid-data");
                            isValid = false;
                        } else {

                            e.querySelector(".api-doc").classList.remove("invalid-data");
                            e.querySelectorAll(".upload-item").forEach(ie => {
                                if (!ie.classList.contains("unvisible")) {
                                    if (ie.querySelector(".upload-response").innerHTML.length > 0) {
                                        ie.style.borderColor = "#2db742";
                                        // e.querySelector(".visa-info-container").querySelector(".data-input").style.borderColor = "#d7d7fb";
                                    } else {
                                        ie.style.borderColor = "var(--light-red)";
                                        //  e.querySelector(".visa-info-container").querySelector(".data-input").style.borderColor = "var(--light-red)";
                                        isValid = false;
                                    }
                                }
                            })
                        }

                    }
                }



                if (e.querySelector(".passportexpiration").value.length > 0 && e.querySelector(".passportexpiration").value !== "-") {
                    let expireDate = document.querySelector(".selected-product").querySelectorAll(".expire-date")[0].value;
                    let expireDate_splited = expireDate.split("-")
                    if (parseInt(expireDate_splited[0]) > 1300 && parseInt(expireDate_splited[0]) < 1500) {
                        expireDate = JalaliDate.convertJalaliToGregorian(expireDate_splited[0], expireDate_splited[1], expireDate_splited[2])
                    }
                    let passexpiredate = e.querySelector(".passportexpiration").value;

                    let passexpiredate_splited = passexpiredate.split("-")
                    if (parseInt(passexpiredate_splited[0]) > 1300 && parseInt(passexpiredate_splited[0]) < 1500) {
                        passexpiredate = JalaliDate.convertJalaliToGregorian(passexpiredate_splited[0], passexpiredate_splited[1], passexpiredate_splited[2])
                        e.querySelector(".passportexpiration").value = JalaliDate.convertJalaliToGregorian(passexpiredate_splited[0], passexpiredate_splited[1], passexpiredate_splited[2])
                    }
                    let passexpiredate_date = new Date(passexpiredate);
                    let expiredate_parts = passexpiredate.split('-');
                    let check_year = parseInt(expiredate_parts[0], 10);
                    let check_month = parseInt(expiredate_parts[1], 10);
                    let check_day = parseInt(expiredate_parts[2], 10);
                    if (isNaN(check_year) || isNaN(check_month) || isNaN(check_day)) {
                        e.querySelector(".passportexpiration-container").querySelector(".passportexpiration").classList.add("notChecked-validate");
                        document.querySelector(".form-body-content.passenger").querySelector(
                            ".data-parent-container").insertAdjacentHTML('beforebegin',
                                `<div class="validate-alert passportexpiration-validate">*تاریخ نامعتبر است.</div>`
                            )
                        isValid = false;
                        document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

                    } else if (check_month < 1 || check_month > 12) {
                        e.querySelector(".passportexpiration-container").querySelector(".passportexpiration").classList.add("notChecked-validate");
                        document.querySelector(".form-body-content.passenger").querySelector(
                            ".data-parent-container").insertAdjacentHTML('beforebegin',
                                `<div class="validate-alert passportexpiration-validate">*تاریخ نامعتبر است.</div>`
                            )
                        isValid = false;
                        document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

                    } else if (check_day < 1 || check_day > new Date(check_year, check_month, 0).getDate()) {
                        e.querySelector(".passportexpiration-container").querySelector(".passportexpiration").classList.add("notChecked-validate");
                        document.querySelector(".form-body-content.passenger").querySelector(
                            ".data-parent-container").insertAdjacentHTML('beforebegin',
                                `<div class="validate-alert passportexpiration-validate">*تاریخ نامعتبر است.</div>`
                            )
                        isValid = false;
                        document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

                    } else if (isNaN(passexpiredate_date.getTime())) {
                        e.querySelector(".passportexpiration-container").querySelector(".passportexpiration").classList.add("notChecked-validate");
                        document.querySelector(".form-body-content.passenger").querySelector(
                            ".data-parent-container").insertAdjacentHTML('beforebegin',
                                `<div class="validate-alert passportexpiration-validate">*تاریخ نامعتبر است.</div>`
                            )
                        isValid = false;
                        document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

                    } else {
                        var time_diff = passexpiredate_date.getTime() - new Date(expireDate).getTime();
                        var days_diff = Math.ceil(time_diff / (1000 * 3600 * 24));
                        if (days_diff < 183) {
                            // e.querySelector(".passportexpiration-container").querySelector(".passportexpiration").classList.add("notChecked-validate");
                            document.querySelector(".form-body-content.passenger").querySelector(
                                ".data-parent-container").insertAdjacentHTML('beforebegin',
                                    `<div class="validate-alert passportexpiration-validate">*تاریخ انقضای گذرنامه باید بیشتر از 6 ماه باشد.</div>`
                                )
                            document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

                            //isValid = false;

                        } else {
                            e.querySelector(".passportexpiration-container").querySelector(".passportexpiration").classList.remove("notChecked-validate");
                        }
                    }


                }


                if (e.querySelector(".birthday").value.length > 0) {
                    let birthdayDate = e.querySelector(".birthday").value;
                    let birthdayDate_splited = birthdayDate.split("-")
                    if (parseInt(birthdayDate_splited[0]) > 1300 && parseInt(birthdayDate_splited[0]) < 1500) {
                        birthdayDate = JalaliDate.convertJalaliToGregorian(birthdayDate_splited[0], birthdayDate_splited[1], birthdayDate_splited[2])
                        e.querySelector(".birthday").value = JalaliDate.convertJalaliToGregorian(birthdayDate_splited[0], birthdayDate_splited[1], birthdayDate_splited[2])
                    }
                    let cms_date = document.getElementById("cms-date").value;
                    let a = "";
                    cms_date.split("/").forEach(function (x) {
                        x.length >= 2 ? a += x : a += ("0" + x);
                        a += "-";
                    })
                    a = a.substr(0, a.length - 1);
                    date = a.split("-");
                    date = date[2] + "-" + date[0] + "-" + date[1];
                    let current_date = new Date(date);
                    let time_diff_birth = current_date.getTime() - new Date(birthdayDate).getTime();
                    let days_diff_birth = Math.ceil(time_diff_birth / (1000 * 3600 * 24));
                    let tmp = (Math.floor(days_diff_birth / 365));
                    if (e.querySelector(".passengerType").value == 2) {
                        if (tmp < 12 || tmp > 98) {
                            document.querySelector(".form-body-content.passenger").querySelector(
                                ".data-parent-container").insertAdjacentHTML('beforebegin',
                                    `<div class="validate-alert birthday-validate">*تاریخ تولد معتبر وارد کنید.</div>`
                                )
                            e.querySelector(".birthday-container").querySelector(".birthday").classList.add("notChecked-validate");
                            isValid = false;
                            document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

                        } else {
                            e.querySelector(".birthday-container").querySelector(".birthday").classList.remove("notChecked-validate");
                        }
                    } else if (e.querySelector(".passengerType").value == 1) {
                        if (tmp < 2 || tmp > 12) {
                            document.querySelector(".form-body-content.passenger").querySelector(
                                ".data-parent-container").insertAdjacentHTML('beforebegin',
                                    `<div class="validate-alert birthday-validate">*تاریخ تولد معتبر وارد کنید.</div>`
                                )
                            e.querySelector(".birthday-container").querySelector(".birthday").classList.add("notChecked-validate");
                            isValid = false;
                            document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

                        } else {
                            e.querySelector(".birthday-container").querySelector(".birthday").classList.remove("notChecked-validate");
                        }
                    } else if (e.querySelector(".passengerType").value == 0) {
                        if (tmp < 0 || tmp > 2) {
                            document.querySelector(".form-body-content.passenger").querySelector(
                                ".data-parent-container").insertAdjacentHTML('beforebegin',
                                    `<div class="validate-alert birthday-validate">*تاریخ تولد معتبر وارد کنید.</div>`
                                )
                            e.querySelector(".birthday-container").querySelector(".birthday").classList.add("notChecked-validate");
                            isValid = false;
                            document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

                        } else {
                            e.querySelector(".birthday-container").querySelector(".birthday").classList.remove("notChecked-validate");
                        }
                    };
                }
                if (!e.querySelector(".ticket-info-container").classList.contains("unvisible")) {
                    const currentValue = e.querySelector(".ticketno").value;
                    if (currentValue === "-") {
                        return;
                    }
                    const siblings = e.parentElement.querySelectorAll('.ticketno');
                    siblings.forEach(function (sibling) {
                        if (sibling !== e.querySelector(".ticketno")) {
                            if (sibling.value === currentValue && currentValue !== "") {
                                e.querySelector(".ticketno").classList.add('notChecked-validate')
                                document.querySelector(".form-body-content.passenger").querySelector(
                                    ".data-parent-container").insertAdjacentHTML('beforebegin',
                                        `<div class="validate-alert siblings-validate">* مقدار Ticket number وارد شده تکراری است  .</div > `
                                    )
                                isValid = false;
                                document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });


                            } else {
                                e.querySelector(".ticketno").classList.remove("notChecked-validate");
                            }
                        }
                    });
                }



            })


        if (isValid) {


            const passengers = new Array();
            let index = 1;
            document.querySelector(".form-body-content.passenger").querySelectorAll(
                ".fieldset-body-container").forEach(e => {
                    if (e.querySelectorAll(".check-empty")[0]) {
                        e.querySelectorAll(".check-empty").forEach(e => {
                            if (e.value.length == 0) {
                                e.value = '-'
                            }
                        })
                    }
                    const passenger = {
                        "value": new Object()
                    };
                    passenger["value"]["financialIndex"] = e.dataset.index;
                    passenger["value"]["index"] = index;
                    passenger["value"]["passengerType"] = e.querySelector(".passengerType")
                        .value;
                    passenger["value"]["firstname"] = e.querySelector(".firstname").value;
                    passenger["value"]["lastname"] = e.querySelector(".lastname").value;
                    passenger["value"]["nationalcode"] = e.querySelector(".nationalcode")
                        .value;
                    passenger["value"]["issuecountryId"] = e.querySelector(
                        ".issuecountryId").value;
                    passenger["value"]["issuecountry"] = e.querySelector(".issuecountry")
                        .value;
                    passenger["value"]["gender"] = e.querySelector(".gender").value;
                    passenger["value"]["birthday"] = e.querySelector(".birthday").value;
                    passenger["value"]["passportcode"] = e.querySelector(".passportcode")
                        .value;
                    passenger["value"]["passportexpiration"] = e.querySelector(
                        ".passportexpiration").value;
                    passenger["value"]["nationality"] = e.querySelector(".nationality")
                        .value;
                    passenger["value"]["nationalityId"] = e.querySelector(".nationalityId")
                        .value;

                    if (!e.getElementsByClassName("ticket-info-container")[0].classList.contains("unvisible")) {
                        if (e.querySelector(".ticketno").value === "-") {
                            e.querySelector(".ticketno").value = Math.random()
                        }
                        passenger["value"]["ticketno"] = e.querySelector(".ticketno")
                            .value;
                    }
                    if (!e.getElementsByClassName("insurance-info-container")[0].classList.contains("unvisible")) {
                        passenger["value"]["ins_code"] = e.querySelector(".ins_code")
                            .value;
                        passenger["value"]["file_address"] = e.querySelector(".file_address")
                            .value;
                    }
                    if (!e.getElementsByClassName("room-number-container")[0].classList.contains("disabled-data-body")) {
                        passenger["value"]["roomid"] = e.querySelector(".roomid")
                            .value;
                    }
                    if (!e.getElementsByClassName("visa-info-container")[0].classList.contains("unvisible")) {
                        passenger["value"]["fathername"] = e.querySelector(".fathername")
                            .value;
                        passenger["value"]["birthcountry"] = e.querySelector(".birthcountry")
                            .value;
                        passenger["value"]["birthcountryId"] = e.querySelector(".birthcountryId")
                            .value;
                        passenger["value"]["passportissuecountry"] = e.querySelector(".passportissuecountry")
                            .value;
                        passenger["value"]["passportissuecountryId"] = e.querySelector(".passportissuecountryId")
                            .value;
                        passenger["value"]["passportissuedate"] = e.querySelector(
                            ".passportissuedate").value;
                    }
                    passengers.push(passenger);
                    index++;
                })
            localStorage.setItem(`contractFloating_passenger`, JSON.stringify(passengers));
            updateStep(element);
            element.dataset.stepShow = "summary";
            element.dataset.stepHide = "financial";
            document.querySelector(".data-body-btn.cancel").dataset.step = "financial";
            setFinancialStep();
        } else {
            if (document.querySelector(".form-body-content.passenger").querySelector(
                ".no-data")) {
                document.querySelector(".form-body-content.passenger").querySelector(".no-data")
                    .remove();
            };
            document.querySelector(".form-body-content.passenger").querySelector(
                ".data-parent-container").insertAdjacentHTML('beforebegin',
                    `<div class="validate-alert no-data">*لطفا اطلاعات را کامل کنید.</div>`
                );
            document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });


        }
    } else if (element.dataset.stepHide == "financial") {
        document.querySelector(".data-body-btn.cancel").innerText = "لغو فرآیند";
        var isValid = true;
        document.querySelector(".form-body-content.financial").querySelectorAll(
            ".data-financial-container").forEach(e => {
                e.querySelectorAll(".data-schema-column").forEach(ie => {
                    ie.querySelectorAll(".is-required").forEach(iee => {
                        if (iee.value.length < 1) {
                            iee.classList.add("invalid-data");
                            isValid = false;
                        } else {
                            iee.classList.remove("invalid-data");
                        }
                    })
                })
            })
        if (isValid) {
            if (element.classList.contains("data-body-btn")) {
                element.innerText = "ثبت نهایی";
            }
            if (document.querySelector(".form-body-content.financial").querySelector(
                ".validate-alert")) {
                document.querySelector(".form-body-content.financial").querySelector(
                    ".validate-alert")
                    .remove();
            };
            updateStep(element);
            element.dataset.stepShow = "upload-doc";
            element.dataset.stepHide = "summary";
            document.querySelector(".data-body-btn.cancel").dataset.step = "summary";
            setSummaryStep();
        } else {
            if (document.querySelector(".form-body-content.financial").querySelector(
                ".validate-alert")) {
                document.querySelector(".form-body-content.financial").querySelector(
                    ".validate-alert")
                    .remove();
            };
            document.querySelector(".form-body-content.financial").querySelector(
                ".data-parent-container").insertAdjacentHTML('beforebegin',
                    `<div class="validate-alert">*لطفا اطلاعات را کامل کنید.</div>`
                );
            document.querySelector(".form-body-content.financial").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });



        }

    } else if (element.dataset.stepHide == "summary") {
        if (element.dataset.upload == "true") {
            if (element.classList.contains("data-body-btn")) {
                element.innerText = "ثبت نهایی";

            }
            updateStep(element);
            document.querySelector(".data-body-btn.next").dataset.stepHide = "upload-doc";
            document.querySelector(".data-body-btn.cancel").dataset.step = "upload-doc";
            hideModal("createObject");
            if (!document.querySelector("#formid-value")) {
                $bc.setSource("cms.upload", true);
            }

        } else {
            let modal_wrapper = document.getElementById("createObject");
            modal_wrapper.style.display = "block";
        }
    } else if (element.dataset.stepHide == "upload-doc") {
        var isValid = true;
        document.querySelector(".upload-container").querySelectorAll(".upload-response").forEach(e => {
            if (e.innerHTML.length > 0) {
                e.closest("fieldset").style.borderColor = "#2db742";
            } else {
                if (document.querySelector(".form-body-content.upload-doc").querySelector(
                    ".validate-alert")) {
                    document.querySelector(".form-body-content.upload-doc").querySelector(
                        ".validate-alert")
                        .remove();
                };
                document.querySelector(".form-body-content.upload-doc").querySelector(
                    ".data-parent-container").insertAdjacentHTML('beforebegin',
                        `<div class="validate-alert no-data">*لطفا اطلاعات را کامل کنید.</div>`
                    );
                e.closest("fieldset").style.borderColor = "var(--light-red)";
                isValid = false;
                document.querySelector(".form-body-content.upload-doc").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

            }
        })
        if (isValid) {
            element.setAttribute("type", "submit");
        }

    }
    const elementsNext = document.querySelectorAll(".form-body-content:not(.unvisible)");
    if (window.innerWidth < 1024 && elementsNext.length > 0) {
        elementsNext[0].scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    // } catch (err) {
    //     console.error('nextStep=' + err.lineNumber + ',' + err.message);
    // }
}
//  check internal or external module
const checkIsInternal = (firstId, secondId, thirdId) => {
    try {

        let internal = true;

        const validInternalIds = [1002236, 1198711];

        if (
            !validInternalIds.includes(parseInt(firstId)) ||
            (secondId && !validInternalIds.includes(parseInt(secondId))) ||
            (thirdId && !validInternalIds.includes(parseInt(thirdId)))
        ) {
            internal = false;
        }


        if (internal) {
            document.querySelectorAll(".checkIsInternal").forEach(e => {
                e.value = '-';
                e.classList.add("check-empty");
                e.classList.remove("is-required")

            })

        } else {
            document.querySelectorAll(".checkIsInternal").forEach(e => {
                e.value = '';
                e.classList.remove("check-empty");
                e.classList.add("is-required")

            })
        }
    } catch (err) {
        console.error('checkIsInternal=' + err.lineNumber + ',' + err.message);
    }


}
//  set transfer storage
const setServiceTransferStorage = (e, transferIndex, serviceIndex, product) => {
    if (!e.querySelector(".transfer").classList.contains("unvisible")) {
        const info = new Object();
        const transfer = new Object();
        const detailsTransfer = new Array();
        info["index"] = transferIndex;
        info["transfer_name"] = e.querySelector(".transfer").querySelector(".transfer_name").value;
        info["transferid"] = e.querySelector(".transfer").querySelector(".transferid").value;
        info["broker"] = e.querySelector(".transfer").querySelector(".broker").value;
        info["brokerid"] = e.querySelector(".transfer").querySelector(".brokerid").value;
        info["exit_time"] = e.querySelector(".transfer").querySelector(".exit_time").value;
        info["exitid"] = e.querySelector(".transfer").querySelector(".exitid").value;
        info["arrival_time"] = e.querySelector(".transfer").querySelector(".arrival_time").value;
        info["arrivalid"] = e.querySelector(".transfer").querySelector(".arrivalid").value;
        info["startAirport"] = e.querySelector(".transfer").querySelector(".startAirport").value;
        info["startAirportId"] = e.querySelector(".transfer").querySelector(".startAirportId").value;
        info["routename"] = e.querySelector(".transfer").querySelector(".routename").value;
        info["routeid"] = e.querySelector(".transfer").querySelector(".routeid").value;
        info["infant_rules"] = e.querySelector(".transfer").querySelector(".infant_rules").value;
        info["child_rules"] = e.querySelector(".transfer").querySelector(".child_rules").value;
        info["transfercount"] = e.querySelector(".transfer").querySelector(".transfercount").value;
        info["servicename"] = e.querySelector(".transfer").querySelector(".servicename").value;
        info["des_transfer"] = e.querySelector(".transfer").querySelector(".des_transfer").value;
        if (!e.querySelector(".transfer").querySelector(".transfer-departure-container").classList.contains("unvisible")) {
            info["departure_routecode"] = e.querySelector(".transfer").querySelector(".departure_routecode ").value;
            info["departure_airline"] = e.querySelector(".transfer").querySelector(".departure_airline").value;
            info["departure_airlineId"] = e.querySelector(".transfer").querySelector(".departure_airlineId").value;
            info["departure_arrival_time"] = e.querySelector(".transfer").querySelector(".departure_arrival_time").value;
        }
        if (!e.querySelector(".transfer").querySelector(".transfer-return-container").classList.contains("unvisible")) {
            info["return_routecode"] = e.querySelector(".transfer").querySelector(".return_routecode ").value;
            info["return_airline"] = e.querySelector(".transfer").querySelector(".return_airline").value;
            info["return_airlineId"] = e.querySelector(".transfer").querySelector(".return_airlineId").value;
            info["return_arrival_time"] = e.querySelector(".transfer").querySelector(".return_arrival_time").value;
        }

        detailsTransfer.push(info);
        transfer["detailsTransfer"] = detailsTransfer;
        product["value"]["transfer"] = transfer;

    }

    if (!e.querySelector(".service").classList.contains("unvisible")) {
        const service = new Object();
        const detailsService = new Array();
        let index = serviceIndex;
        e.querySelector(".service").querySelector(".data-parent-container").querySelectorAll(
            ".fieldset-body-container").forEach(ie => {
                const info = new Object();
                info.index = index;
                info.begindate2 = ie.querySelector(".begindate2").value;
                info.begindateid2 = ie.querySelector(".begindateid2")
                    .value;
                info.startCity = ie.querySelector(".startCity").value;
                info.startCityId = ie.querySelector(".startCityId").value;
                info.servicename = ie.querySelector(".servicename").value;
                info.broker = ie.querySelector(".broker").value;
                info.brokerid = ie.querySelector(".brokerid").value;
                info.exit_time = ie.querySelector(".exit_time").value;
                info.exitid = ie.querySelector(".exitid").value;
                info.arrival_time = ie.querySelector(".arrival_time").value;
                info.arrivalid = ie.querySelector(".arrivalid").value;
                info.infant_rules = ie.querySelector(".infant_rules").value;
                info.child_rules = ie.querySelector(".child_rules").value;
                detailsService.push(info);
                index++;


            })
        service["detailsService"] = detailsService;
        product["value"]["service"] = service;
    }
}

//  hide modal
const hideModal = (id) => {
    let modal_el = document.getElementById(id);
    modal_el.style.display = "none";
}
//  set finance
const setFinancialStep = () => {
    // try {
    const dataStorage = localStorage.getItem('contractFloating_passenger');
    if (dataStorage) {
        const jsonDataStorage = JSON.parse(dataStorage);
        const appended_element = document.querySelector(".form-body-content.financial")
            .querySelector(".fieldset-body-container").innerHTML;
        document.querySelector(".form-body-content.financial").querySelector(
            ".data-parent-container").innerHTML = "";
        for (const element of jsonDataStorage) {
            const child = document.createElement("fieldset");
            child.className = "fieldset-body-container";
            child.dataset.index = element.value.index;
            child.innerHTML = appended_element;
            child.querySelector("legend").querySelector(".space").innerHTML =
                `(${element.value.firstname} ${element.value.lastname})`
            child.querySelector(".nationalcode").innerText = element.value.nationalcode;
            child.querySelector(".issuecountry").innerText = element.value.issuecountry;
            child.querySelector(".birthday").innerText = element.value.birthday;
            child.querySelector(".passportcode").innerText = element.value.passportcode;
            child.querySelector(".passportexpiration").innerText = element.value
                .passportexpiration;
            child.querySelector(".nationality").innerText = element.value.nationality;
            if (element.value.gender == 0) {
                child.querySelector(".gender").innerText = "خانم";
            } else {
                child.querySelector(".gender").innerText = "آقا";
            }
            if (element.value.ticketno) {
                child.querySelector(".ticket-info-container").classList.remove("unvisible");
                child.querySelector(".ticketno").innerText = element.value.ticketno;
            } else {
                child.querySelector(".ticket-info-container").classList.add("unvisible");
                child.querySelector(".ticketno").innerText = "";
            }
            if (element.value.ins_code) {
                child.querySelectorAll(".insutance-info-container").forEach(e => {
                    e.classList.remove("unvisible");
                })
                child.querySelector(".ins_code").innerText = element.value.ins_code;
                child.querySelector(".file_address").innerText = element.value.file_address;

            } else {
                child.querySelectorAll(".insutance-info-container").forEach(e => {
                    e.classList.add("unvisible");
                })
                child.querySelector(".ins_code").innerText = "";
                child.querySelector(".file_address").innerText = "";
            }
            if (element.value.fathername) {
                child.querySelectorAll(".visa-info-container").forEach(e => {
                    e.classList.remove("unvisible");
                })
                child.querySelector(".fathername").innerText = element.value.fathername;
                child.querySelector(".birthcountry").innerText = element.value.birthcountry;
                child.querySelector(".passportissuecountry").innerText = element.value.passportissuecountry;
                child.querySelector(".passportissuedate").innerText = element.value.passportissuedate;

            } else {
                child.querySelectorAll(".visa-info-container").forEach(e => {
                    e.classList.add("unvisible");
                })
                child.querySelector(".fathername").innerText = "";
                child.querySelector(".birthcountry").innerText = "";
                child.querySelector(".passportissuecountry").innerText = "";
                child.querySelector(".passportissuedate").innerText = "";
            }
            if (element.value.roomid) {
                child.querySelector(".roomid-content").classList.remove("unvisible");
                child.querySelector(".roomid").innerText = element.value.roomid;
            } else {
                child.querySelector(".roomid-content").classList.add("unvisible");
                child.querySelector(".roomid").innerText = "";
            }
            setFinancialCost(child, element.value.financialIndex);
            document.querySelector(".form-body-content.financial").querySelector(
                ".data-parent-container").insertAdjacentElement('beforeend', child);

        }
    }
    // } catch (err) {
    //     console.error('setFinancialStep=' + err.lineNumber + ',' + err.message);
    // }
}
//  set finance cost
const setFinancialCost = (element, index) => {
    try {
        const dataStorage = localStorage.getItem('contractFloating_product');
        if (dataStorage) {
            const jsonDataStorage = JSON.parse(dataStorage);
            const appended_element = element.querySelector(".data-financial-container")
                .querySelector(".data-schema-column").innerHTML;
            element.querySelector(".data-financial-container").innerHTML = "";
            let loop_len = 1;
            let loop_len_service = 0;
            let loop_len_transfer = 0;
            let loop_len_insurance = 0;
            let loop_len_visa = 0;
            if (jsonDataStorage[0].value.productType == 249) {
                loop_len = 2
                if (jsonDataStorage[0].value.insurance) {
                    loop_len_insurance = 1;
                } if (jsonDataStorage[0].value.visa) {
                    loop_len_visa = jsonDataStorage[0].value.visa.detailsVisa.length;
                }


            }

            if (jsonDataStorage[0].value.productType == 251) {
                if (jsonDataStorage[0].value.visa) {
                    loop_len_visa = 1;
                }
            }
            if (jsonDataStorage[0].value.productType == 501) {
                loop_len = 0
                if (jsonDataStorage[0].value.transfer) {
                    loop_len += 1;
                    loop_len_transfer = 1
                }
                if (jsonDataStorage[0].value.service) {
                    for (const element of jsonDataStorage[0].value.service.detailsService) {
                        loop_len += 1;
                        loop_len_service += 1
                    }

                }
            }

            if (jsonDataStorage[0].value.productType == 251 || jsonDataStorage[0].value.productType == 249) {
                if (jsonDataStorage[0].value.transfer) {
                    loop_len += 1;
                    loop_len_transfer = 1
                }
                if (jsonDataStorage[0].value.service) {
                    for (const element of jsonDataStorage[0].value.service.detailsService) {
                        loop_len += 1;
                        loop_len_service += 1
                    }

                }
            }
            for (var i = 0; i < loop_len; i++) {
                const child = document.createElement("div");
                child.className = "data-schema-column d-grid-4";
                child.innerHTML = appended_element;
                if (jsonDataStorage[0].value.productType == 251) {
                    if (loop_len_service == 0) {
                        if (loop_len_transfer !== 0) {
                            switch (i) {
                                case 0:
                                    title_fa = "هتل";
                                    type = "hotel";
                                    break;
                                case 1:
                                    title_fa = "ترنسفر";
                                    type = "transfer";
                                    break;
                            }
                        } else {
                            switch (i) {
                                case 0:
                                    title_fa = "هتل";
                                    type = "hotel";
                                    break;

                            }
                        }
                    } else {
                        try {
                            switch (i) {
                                case 0:
                                    title_fa = "هتل";
                                    type = "hotel";
                                    break;
                                case i:
                                    title_fa = `${jsonDataStorage[0].value.service.detailsService[i - 1].servicename}`;
                                    type = "service";
                                    break;
                            }
                        } catch (err) {
                            console.error('title_fa=' + err.lineNumber + ',' + err.message);
                        }


                    }





                } else if (jsonDataStorage[0].value.productType == 249) {
                    if (loop_len_service == 0) {

                        if (loop_len_transfer !== 0) {

                            switch (i) {
                                case 0:
                                    title_fa = "پرواز رفت و برگشت";
                                    type = "flight";
                                    break;
                                case 1:
                                    title_fa = "هتل";
                                    type = "hotel";
                                    break;
                                case 2:
                                    title_fa = "ترنسفر";
                                    type = "transfer";
                                    break;
                            }
                        } else {
                            switch (i) {
                                case 0:
                                    title_fa = "پرواز رفت و برگشت";
                                    type = "flight";
                                    break;
                                case 1:
                                    title_fa = "هتل";
                                    type = "hotel";
                                    break;

                            }
                        }
                    } else {
                        if (loop_len_transfer !== 0) {
                            try {
                                switch (i) {
                                    case 0:
                                        title_fa = "پرواز رفت و برگشت";
                                        type = "flight";
                                        break;
                                    case 1:
                                        title_fa = "هتل";
                                        type = "hotel";
                                        break;
                                    case 2:
                                        title_fa = "ترنسفر";
                                        type = "transfer";
                                        break;
                                    case i:
                                        title_fa = `${jsonDataStorage[0].value.service.detailsService[i - 3].servicename}`;
                                        type = "service";
                                        break;

                                }
                            } catch (err) {
                                console.error('title_fa=' + err.lineNumber + ',' + err.message);
                            }
                        } else {
                            try {
                                switch (i) {
                                    case 0:
                                        title_fa = "پرواز رفت و برگشت";
                                        type = "flight";
                                        break;
                                    case 1:
                                        title_fa = "هتل";
                                        type = "hotel";
                                        break;
                                    case i:
                                        title_fa = `${jsonDataStorage[0].value.service.detailsService[i - 2].servicename}`;
                                        type = "service";
                                        break;

                                }

                            } catch (err) {
                                console.error('title_fa=' + err.lineNumber + ',' + err.message);
                            }
                        }

                        try {
                            switch (i) {
                                case 0:
                                    title_fa = "پرواز رفت و برگشت";
                                    type = "flight";
                                    break;
                                case 1:
                                    title_fa = "هتل";
                                    type = "hotel";
                                    break;
                                case i:
                                    title_fa = `${jsonDataStorage[0].value.service.detailsService[i - 2].servicename}`;
                                    type = "service";
                                    break;
                            }
                        } catch (err) {
                            console.error('title_fa=' + err.lineNumber + ',' + err.message);
                        }


                    }



                } else if (jsonDataStorage[0].value.productType == 501) {
                    if (loop_len_service == 0) {
                        if (loop_len_transfer !== 0) {
                            switch (i) {
                                case 0:
                                    title_fa = "ترنسفر";
                                    type = "transfer";
                                    break;
                            }
                        }
                    } else {
                        try {
                            switch (i) {
                                case i:
                                    title_fa = `${jsonDataStorage[0].value.service.detailsService[i].servicename}`;
                                    type = "service";
                                    break;
                            }
                        } catch (err) {
                            console.error('title_fa=' + err.lineNumber + ',' + err.message);
                        }


                    }


                }
                else {
                    const schema_id = parseInt(jsonDataStorage[0].value.productType);

                    switch (schema_id) {
                        case 291:
                            title_fa = "پرواز یکطرفه:";
                            type = "flight";
                            break;
                        case 290:
                            title_fa = "پرواز رفت و برگشت";
                            type = "flight";
                            break;
                        case 251:
                            title_fa = "هتل";
                            type = "hotel";
                            break;
                        case 139:
                            title_fa = "بیمه";
                            type = "insurance";
                            break;
                        case 250:
                            title_fa = "ویزا";
                            type = "visa";
                            break;

                    }
                }

                if (i == loop_len - 1) {
                    if (jsonDataStorage[0].value.productType == 251 || jsonDataStorage[0].value.productType == 249 || jsonDataStorage[0].value.productType == 501) {
                        if (loop_len_service !== 0) {
                            if (loop_len_transfer !== 0) {
                                setFinancialCostFieldset(child, index, 'transfer', i, loop_len_service, loop_len_transfer, 'ترنسفر');

                            } else {
                                setFinancialCostFieldset(child, index, type, i, loop_len_service, loop_len_transfer, title_fa);
                            }
                        } else {

                            setFinancialCostFieldset(child, index, type, i, loop_len_service, loop_len_transfer, title_fa);
                        }

                    } else {
                        setFinancialCostFieldset(child, index, type, i, loop_len_service, loop_len_transfer, title_fa);
                    }
                } else {
                    setFinancialCostFieldset(child, index, type, i, loop_len_service, loop_len_transfer, title_fa);

                }




                element.querySelector(".data-financial-container").insertAdjacentElement(
                    'beforeend', child);

            }

            if (jsonDataStorage[0].value.productType == 251) {

                if (loop_len_insurance == 1) {
                    const child = document.createElement("div");
                    child.className = "data-schema-column d-grid-4";
                    child.innerHTML = appended_element;
                    setFinancialCostFieldset(child, index, 'insurance', i, loop_len_service, loop_len_transfer, 'بیمه');

                    element.querySelector(".data-financial-container").insertAdjacentElement(
                        'beforeend', child);
                }
                if (loop_len_visa == 1) {

                    const child = document.createElement("div");
                    child.className = "data-schema-column d-grid-4";
                    child.innerHTML = appended_element;
                    setFinancialCostFieldset(child, index, 'visa', i, loop_len_service, loop_len_transfer, 'ویزا');
                    element.querySelector(".data-financial-container").insertAdjacentElement(
                        'beforeend', child);



                }


            }
            if (jsonDataStorage[0].value.productType == 249) {

                if (loop_len_insurance == 1) {
                    const child = document.createElement("div");
                    child.className = "data-schema-column d-grid-4";
                    child.innerHTML = appended_element;
                    setFinancialCostFieldset(child, index, 'insurance', i, loop_len_service, loop_len_transfer, 'بیمه');

                    element.querySelector(".data-financial-container").insertAdjacentElement(
                        'beforeend', child);
                }
                if (loop_len_visa !== 0) {
                    for (var j = 0; j < loop_len_visa; j++) {
                        const child = document.createElement("div");
                        child.className = "data-schema-column d-grid-4";
                        child.innerHTML = appended_element;
                        setFinancialCostFieldset(child, index, 'visa', j, loop_len_service, loop_len_transfer, jsonDataStorage[0].value.visa.detailsVisa[j].visaname);
                        element.querySelector(".data-financial-container").insertAdjacentElement(
                            'beforeend', child);
                    }



                }

            }



        }



    } catch (err) {
        console.error('setFinancialCost=' + err.lineNumber + ',' + err.message);
    }
}
//  set finance field
const setFinancialCostFieldset = async (child, index, type, i, loop_len_service, loop_len_transfer, title_fa) => {
    try {
        child.querySelector(".title").innerHTML = title_fa;
        setInputIndexCost(child, index, type, i, loop_len_service, loop_len_transfer);
    } catch (err) {
        console.error('setFinancialCostFieldset=' + err.lineNumber + ',' + err.message);
    }
}
//  reset passenger
const resetPassengerForm = async (element) => {
    try {
        if (element == 'visa-info-items') {
            document.querySelector(`.${element}`).querySelectorAll(".upload-item").forEach(e => {
                if (!e.classList.contains("unvisible")) {
                    e.remove();
                }
            })
            if (document.querySelectorAll(".docName")[0]) {
                document.querySelectorAll(".docName").forEach(e => {

                    e.remove();

                })
            }


        } else if (element == 'room-number-container') {
            document.querySelectorAll(`.${element}`).forEach(e => {
                e.querySelector(".data-id").setAttribute("name", "");
                e.querySelector(".data-id").value = '';
                e.classList.add("disabled-data-body");
                e.querySelector(".data-input").value = '';
                e.querySelector(".data-input").classList.remove("is-required")
                if (e.querySelector(".data-input").classList.contains("invalid-data")) {
                    e.querySelector(".data-input").classList.remove("invalid-data")
                }

            })

        } else {
            document.querySelectorAll(`.${element}`).forEach(e => {
                e.classList.add("unvisible");
                if (e.querySelector(".data-input")) {
                    e.querySelector(".data-input").setAttribute("name", "");
                    e.querySelector(".data-input").classList.remove("is-required")
                    if (e.querySelector(".data-input").classList.contains("invalid-data")) {
                        e.querySelector(".data-input").classList.remove("invalid-data")
                    }
                }


            })
        }

    } catch (err) {
        console.error('resetPassengerForm=' + err.lineNumber + ',' + err.message);
    }
}
//  set summary
const setSummaryStep = async () => {
    try {
        const dataStorageBuyer = localStorage.getItem('contractFloating_buyer');
        const dataStorageProduct = localStorage.getItem('contractFloating_product');
        const dataStoragePassenger = localStorage.getItem('contractFloating_passenger');
        if (dataStorageBuyer) {
            const jsonDataStorage = JSON.parse(dataStorageBuyer);
            if (jsonDataStorage.value.mid == 18) {
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .classList.remove("unvisible");
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-passenger").classList.add("unvisible");
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .querySelector(".name1").innerText = jsonDataStorage.value.name1;
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .querySelector(".name2").innerText = jsonDataStorage.value.name2;
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .querySelector(".tel").innerText = jsonDataStorage.value.telcode +
                    jsonDataStorage.value.tel;
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .querySelector(".mobile").innerText = jsonDataStorage.value.mobilecode +
                    jsonDataStorage.value.mobile;
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .querySelector(".address").innerText = jsonDataStorage.value.address;
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .querySelector(".website").innerText = jsonDataStorage.value.website;
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .querySelector(".email").innerText = jsonDataStorage.value.email;
            } else {
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-agancy")
                    .classList.add("unvisible");
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-passenger").classList.remove("unvisible");
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-passenger").querySelector(".name1").innerText = jsonDataStorage
                        .value.name1;
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-passenger").querySelector(".name2").innerText = jsonDataStorage
                        .value.name2;
                if (jsonDataStorage.value.tel == '-') {
                    document.querySelector(".form-body-content.summary").querySelector(
                        ".buyer-passenger").querySelector(".tel").innerText = jsonDataStorage.value.tel;
                } else {
                    document.querySelector(".form-body-content.summary").querySelector(
                        ".buyer-passenger").querySelector(".tel").innerText = jsonDataStorage
                            .value
                            .telcode + jsonDataStorage.value.tel;
                }


                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-passenger").querySelector(".mobile").innerText = jsonDataStorage
                        .value.mobilecode + jsonDataStorage.value.mobile;
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-passenger").querySelector(".address").innerText =
                    jsonDataStorage
                        .value.address;
                if (jsonDataStorage.value.gender == 0) {
                    document.querySelector(".form-body-content.summary").querySelector(
                        ".buyer-passenger").querySelector(".gender").innerText = "خانم";
                } else {
                    document.querySelector(".form-body-content.summary").querySelector(
                        ".buyer-passenger").querySelector(".gender").innerText = "آقا";
                }
                document.querySelector(".form-body-content.summary").querySelector(
                    ".buyer-passenger").querySelector(".email").innerText = jsonDataStorage
                        .value.email;
            }
        }
        if (dataStoragePassenger) {
            const jsonDataStorage = JSON.parse(dataStoragePassenger);
            let output = "";
            for (const element of jsonDataStorage) {
                let passengerType = "";
                if (element.value.passengerType == 0) {
                    passengerType = "نوزاد";
                } else if (element.value.passengerType == 1) {
                    passengerType = "کودک";
                } else {
                    passengerType = "بزرگسال";
                }

                output += `<tr>${element.value.roomid ? `<td class="roomid">${element.value.roomid}</td>` : ''}<td class="firstname">${element.value.firstname}</td>
                                            <td class="lastname">${element.value.lastname}</td>
                                            <td class="nationalcode">${element.value.nationalcode}</td>
                                            <td class="birthday">${element.value.birthday}</td>
                                            <td class="gender">${element.value.gender == 0 ? "خانم" : "آقا"}</td>
                                            <td class="issuecountry">${element.value.issuecountry}</td>
                                            <td class="passportcode">${element.value.passportcode}</td>
                                            <td class="passportexpiration">${element.value.passportexpiration}</td>
                                            <td class="nationality">${element.value.nationality}</td>
                                            <td class="passengerType">${passengerType}</td>
                                            ${element.value.ticketno ? `<td class="ticketno">${element.value.ticketno}</td>` : ``}
                                            ${element.value.fathername ? `<td class="fathername">${element.value.fathername}</td><td class="birthcountry">${element.value.birthcountry}</td><td class="passportissuecountry">${element.value.passportissuecountry}</td><td class="passportissuedate">${element.value.passportissuedate}</td>` : ``}
                                            ${element.value.ins_code ? `<td class="ins_code">${element.value.ins_code}</td><td class="file_address">${element.value.file_address}</td>` : ``}
                                            <td class="p-relative">
                                                <div class="icon cursor-pointer" onclick="showIconDetail(this)">
                                                    <svg width="6" height="20" viewBox="0 0 6 20"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M3.00717 7.80503C1.81669
                                            7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
                                            12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
                                            10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
                                            2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
                                            4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
                                            0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
                                            0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
                                            20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
                                            17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
                                            15.6099 5.15002 16.5855 5.15002 17.805Z"
                                                            fill="#767676"></path>
                                                    </svg></div>
                                                    <a href="#${element.value.financialIndex}-passenger" class="iconsDetail unvisible" onclick="backToList(this,'financial','passenger')">
                                                    <span class="iconItem"></span>
                                                    <span class="title">مشاهده</span><svg
                                                        fill="#000000" height="15px" width="15px"
                                                        version="1.1" id="Capa_1"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        xmlns:xlink="http://www.w3.org/1999/xlink"
                                                        viewBox="0 0 80.794 80.794"
                                                        xml:space="preserve">
                                                        <g>
                                                            <g>
                                                                <path
                                                                    d="M79.351,38.549c-0.706-0.903-17.529-22.119-38.953-22.119c-21.426,0-38.249,21.216-38.955,22.119L0,40.396l1.443,1.847    c0.706,0.903,17.529,22.12,38.955,22.12c21.424,0,38.247-21.217,38.953-22.12l1.443-1.847L79.351,38.549z M40.398,58.364    c-15.068,0-28.22-13.046-32.643-17.967c4.425-4.922,17.576-17.966,32.643-17.966c15.066,0,28.218,13.045,32.642,17.966    C68.614,45.319,55.463,58.364,40.398,58.364z" />
                                                                <path
                                                                    d="M40.397,23.983c-9.052,0-16.416,7.363-16.416,16.414c0,9.053,7.364,16.417,16.416,16.417s16.416-7.364,16.416-16.417    C56.813,31.346,49.449,23.983,40.397,23.983z M40.397,50.813c-5.744,0-10.416-4.673-10.416-10.417    c0-5.742,4.672-10.414,10.416-10.414c5.743,0,10.416,4.672,10.416,10.414C50.813,46.14,46.14,50.813,40.397,50.813z" />
                                                            </g>
                                                        </g>
                                                    </svg>
                                                    </sp>



                                                </a>
                                            </td>
                                        </tr>`
            }
            document.querySelector(".form-body-content.summary").querySelector(
                ".passengers-tbody").innerHTML = output;


        }
        if (dataStorageProduct) {
            const jsonDataStorage = JSON.parse(dataStorageProduct);
            let output = "";
            for (const element of jsonDataStorage) {
                let productType = "";
                if (element.value.productType == 291) {
                    output += `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(پرواز یکطرفه)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
    <th>فرودگاه مبدا</th>
    <th>فرودگاه مقصد</th>
    <th>تاریخ سفر</th>
    <th>شماره پرواز</th>
    <th>ایرلاین</th>
    <th><svg width="6" height="20" viewBox="0 0 6 20"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
        </svg></th>
</thead>
<tbody class="data-tbody-container">
    ${await productSummaryDetails(element.value, element.value.details, element.value.productType, 'oneway-product')}
</tbody>
</table>

</div>
</div>
</fieldset > `
                } else if (element.value.productType == 290) {
                    output += `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(پرواز رفت و برگشت-رفت)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
    <th>فرودگاه مبدا</th>
    <th>فرودگاه مقصد</th>
    <th>تاریخ سفر</th>
    <th>شماره پرواز</th>
    <th>ایرلاین</th>
    <th><svg width="6" height="20" viewBox="0 0 6 20"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
        </svg></th>
</thead>
<tbody class="data-tbody-container">
    ${await productSummaryDetails(element.value.departure, element.value.departure.detailsDeparture, element.value.productType, 'roundTripDeparture-product')}
</tbody>
</table>

</div>
</div>
</fieldset > <fieldset class="fieldset-body-container p-relative">
                <legend> <span class="legend-text font_13">اطلاعات محصول<span
                    class="space">(پرواز رفت و برگشت-برگشت)</span></span></legend>
                <div class="fieldset-data-container has-padding">
                    <div class="data-schema-column font_13">
                        <table class="data-table-container w_100 text-center font_13"
                            cellspacing="0">
                            <thead class="data-thead-container">
                                <th>فرودگاه مبدا</th>
                                <th>فرودگاه مقصد</th>
                                <th>تاریخ سفر</th>
                                <th>شماره پرواز</th>
                                <th>ایرلاین</th>
                                <th><svg width="6" height="20" viewBox="0 0 6 20"
                                    fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
                                </svg></th>
                            </thead>
                            <tbody class="data-tbody-container">
                                ${await productSummaryDetails(element.value.destination, element.value.destination.detailsDestination, element.value.productType, 'roundTripDestination-product')}
                            </tbody>
                        </table>

                    </div>
                </div>
            </fieldset>`
                } else if (element.value.productType == 251) {
                    output += `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(هتل)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
    <th>نام اتاق</th>
    <th>شماره اتاق</th>
    <th>نوع اتاق</th>
    <th>خدمات </th>
    <th>چشم انداز</th>
    <th><svg width="6" height="20" viewBox="0 0 6 20"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
        </svg></th>
</thead>
<tbody class="data-tbody-container">
    ${await productSummaryDetails(element.value, element.value.details, element.value.productType, 'hotel-product')}
</tbody>
</table>

</div>
</div>
</fieldset >${element.value.transfer ? `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(خدمات)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
<th>نوع خدمات</th>
<th>نام خدمات</th>
    <th><svg width="6" height="20" viewBox="0 0 6 20"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
        </svg></th>
</thead>
<tbody class="data-tbody-container">
    ${await productSummaryDetails(element.value, element.value.transfer.detailsTransfer, 501, 'hotelTransfer-product')}
</tbody>
</table>

</div>
</div>
</fieldset >`: ``}${element.value.service ? `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(سرویس)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
<th>شهر</th>
<th>نام سرویس</th>
    <th><svg width="6" height="20" viewBox="0 0 6 20"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
        </svg></th>
</thead>
<tbody class="data-tbody-container">
    ${await productSummaryDetails(element.value, element.value.service.detailsService, 501, 'hotelService-product')}
</tbody>
</table>

</div>
</div>
</fieldset >`: ``}${element.value.visa ? `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(ویزا)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
    <th>کشور</th>
    <th>نام ویزا</th>
    <th>کاربرد ویزا</th>
    <th>نوع ویزا</th>
<th><svg width="6" height="20" viewBox="0 0 6 20"
        fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
    </svg></th>
</thead>
<tbody class="data-tbody-container">
${await productSummaryDetails(element.value, element.value.visa, 251250, 'hotelVisa-product')}
</tbody>
</table>

</div>
</div>
</fieldset>`: ``
                        }`
                } else if (element.value.productType == 249) {
                    output += `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(تور - پرواز رفت و برگشت - رفت)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
<th>فرودگاه مبدا</th>
<th>فرودگاه مقصد</th>
<th>تاریخ سفر</th>
<th>شماره پرواز</th>
<th>ایرلاین</th>
<th><svg width="6" height="20" viewBox="0 0 6 20"
        fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
    </svg></th>
</thead>
<tbody class="data-tbody-container">
${await productSummaryDetails(element.value.flight.departure, element.value.flight.departure.detailsDeparture, 249290, 'tourDeparture-product')}
</tbody>
</table>

</div>
</div>
</fieldset > <fieldset class="fieldset-body-container p-relative">
                <legend> <span class="legend-text font_13">اطلاعات محصول<span
                    class="space">(تور - پرواز رفت و برگشت - برگشت)</span></span></legend>
                <div class="fieldset-data-container has-padding">
                    <div class="data-schema-column font_13">
                        <table class="data-table-container w_100 text-center font_13"
                            cellspacing="0">
                            <thead class="data-thead-container">
                                <th>فرودگاه مبدا</th>
                                <th>فرودگاه مقصد</th>
                                <th>تاریخ سفر</th>
                                <th>شماره پرواز</th>
                                <th>ایرلاین</th>
                                <th><svg width="6" height="20" viewBox="0 0 6 20"
                                    fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
                                </svg></th>
                            </thead>
                            <tbody class="data-tbody-container">
                                ${await productSummaryDetails(element.value.flight.destination, element.value.flight.destination.detailsDestination, 249290, 'tourDestination-product')}
                            </tbody>
                        </table>

                    </div>
                </div>
            </fieldset>
${await summaryDetailsTourHotel(element.value.hotel, 249251, 'tourHotelRoom-product')}
${element.value.insurance ? `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(بیمه)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
<th>کشور</th>
<th>نام بیمه</th>
<th><svg width="6" height="20" viewBox="0 0 6 20"
        fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
    </svg></th>
</thead>
<tbody class="data-tbody-container">
${await productSummaryDetails(element.value, element.value.insurance, 249139, 'tourInsurance-product')}
</tbody>
</table>

</div>
</div>
</fieldset>`: ``
                        }${element.value.visa ? `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(ویزا)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
    <th>کشور</th>
    <th>نام ویزا</th>
    <th>کاربرد ویزا</th>
    <th>نوع ویزا</th>
<th><svg width="6" height="20" viewBox="0 0 6 20"
        fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
    </svg></th>
</thead>
<tbody class="data-tbody-container">
${await productSummaryDetails(element.value, element.value.visa.detailsVisa, 249250, 'tourVisa-product')}
</tbody>
</table>

</div>
</div>
</fieldset>`: ``
                        }`
                } else if (element.value.productType == 139) {
                    output += `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(بیمه)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
<th>کشور</th>
<th>نام بیمه</th>
<th><svg width="6" height="20" viewBox="0 0 6 20"
        fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
    </svg></th>
</thead>
<tbody class="data-tbody-container">
${await productSummaryDetails(element.value, element.value.details, 139, 'insurance-product')}
</tbody>
</table>

</div>
</div>
</fieldset > `
                } else if (element.value.productType == 250) {
                    output += `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(ویزا)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
<th>کشور</th>
<th>نام ویزا</th>
<th>کاربرد ویزا</th>
<th>نوع ویزا</th>
<th><svg width="6" height="20" viewBox="0 0 6 20"
fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
</svg></th>
</thead>
<tbody class="data-tbody-container">
${await productSummaryDetails(element.value, element.value, 250, 'visa-product')}
</tbody>
</table>

</div>
</div>
</fieldset> `
                } else if (element.value.productType == 501) {
                    output += element.value.service ? `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(سرویس)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
<th>شهر</th>
<th>نام سرویس</th>

    <th><svg width="6" height="20" viewBox="0 0 6 20"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
        </svg></th>
</thead>
<tbody class="data-tbody-container">
    ${await productSummaryDetails(element.value, element.value.service.detailsService, 501, 'service-product')}
</tbody>
</table>

</div>
</div>
</fieldset > `: ``

                    output +=
                        element.value.transfer ? `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(خدمات)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
<th>نوع خدمات</th>
<th>نام خدمات</th>
    <th><svg width="6" height="20" viewBox="0 0 6 20"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
        </svg></th>
</thead>
<tbody class="data-tbody-container">
    ${await productSummaryDetails(element.value, element.value.transfer.detailsTransfer, 501, 'transfer-product')}
</tbody>
</table>

</div>
</div>
</fieldset > `: ``

                }
            }
            document.querySelector(".form-body-content.summary").querySelector(
                ".product-summary").innerHTML = output;
        }
    }
    catch (err) {
        console.error('setSummaryStep=' + err.lineNumber + ',' + err.message);
    }
}
//  set summary(specialized for tour)
const summaryDetailsTourHotel = async (element, productId, id) => {
    let output = "";
    if (productId == 249251) {
        for (const item of element) {
            output += `<fieldset class="fieldset-body-container p-relative">
<legend> <span class="legend-text font_13">اطلاعات محصول<span
class="space">(هتل)</span></span></legend>
<div class="fieldset-data-container has-padding">
<div class="data-schema-column font_13">
<table class="data-table-container w_100 text-center font_13"
cellspacing="0">
<thead class="data-thead-container">
    <th>نام اتاق</th>
    <th>شماره اتاق</th>
    <th>نوع اتاق</th>
    <th>خدمات </th>
    <th>چشم انداز</th>
    <th><svg width="6" height="20" viewBox="0 0 6 20"
            fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z" fill="#767676"></path>
        </svg></th>
</thead>
<tbody class="data-tbody-container">
    ${await productSummaryDetails(item, item.details, 249251, 'tourHotelRoom-product', item.index)}
</tbody>
</table>

</div>
</div>
</fieldset > `

        }
    }
    return output;
}
//  set summary(product)
const productSummaryDetails = async (parentelement, element, productId, id, parentId) => {

    let output = "";
    let parent_id = "";
    if (parentId !== undefined) {
        parent_id = parentId + '-'
    }

    if (productId == 291 || productId == 290 || productId == 249290) {
        for (const item of element) {
            output += `<tr >
<td>${item.startAirport}</td>
<td>${item.endAirport}</td>
<td>${parentelement.begindate}</td>
<td>${item.flightNumber}</td>
<td>${item.airline}</td>
<td class="p-relative">
<div class="icon cursor-pointer" onclick="showIconDetail(this)">
<svg width="6" height="20" viewBox="0 0 6 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z"
        fill="#767676"></path>
</svg></div>
<a href="#${item.index}-${id}" class="iconsDetail unvisible" onclick="backToList(this,'passenger','product')">
<span class="iconItem"></span>
<span class="title">مشاهده</span><svg
    fill="#000000" height="15px" width="15px"
    version="1.1" id="Capa_1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 80.794 80.794"
    xml:space="preserve">
    <g>
        <g>
            <path
                d="M79.351,38.549c-0.706-0.903-17.529-22.119-38.953-22.119c-21.426,0-38.249,21.216-38.955,22.119L0,40.396l1.443,1.847    c0.706,0.903,17.529,22.12,38.955,22.12c21.424,0,38.247-21.217,38.953-22.12l1.443-1.847L79.351,38.549z M40.398,58.364    c-15.068,0-28.22-13.046-32.643-17.967c4.425-4.922,17.576-17.966,32.643-17.966c15.066,0,28.218,13.045,32.642,17.966    C68.614,45.319,55.463,58.364,40.398,58.364z" />
            <path
                d="M40.397,23.983c-9.052,0-16.416,7.363-16.416,16.414c0,9.053,7.364,16.417,16.416,16.417s16.416-7.364,16.416-16.417    C56.813,31.346,49.449,23.983,40.397,23.983z M40.397,50.813c-5.744,0-10.416-4.673-10.416-10.417    c0-5.742,4.672-10.414,10.416-10.414c5.743,0,10.416,4.672,10.416,10.414C50.813,46.14,46.14,50.813,40.397,50.813z" />
        </g>
    </g>
</svg>
</sp>



</a>
</td >
</tr > `;

        }
    } else if (productId == 251 || productId == 249251) {

        for (const item of element) {
            output += `<tr ><td>${item.roomname}</td>
<td>${item.roomid}</td>
<td>${item.onrequest == 0 ? 'onrequest' : 'available'}</td>
<td>${item.services}</td>
<td>${item.viewname}</td>
<td class="p-relative">
<div class="icon cursor-pointer" onclick="showIconDetail(this)">
<svg width="6" height="20" viewBox="0 0 6 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z"
        fill="#767676"></path>
</svg></div>
<a href="#${parent_id}${item.index}-${id}" class="iconsDetail unvisible" onclick="backToList(this,'passenger','product')">
<span class="iconItem"></span>
<span class="title">مشاهده</span><svg
    fill="#000000" height="15px" width="15px"
    version="1.1" id="Capa_1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 80.794 80.794"
    xml:space="preserve">
    <g>
        <g>
            <path
                d="M79.351,38.549c-0.706-0.903-17.529-22.119-38.953-22.119c-21.426,0-38.249,21.216-38.955,22.119L0,40.396l1.443,1.847    c0.706,0.903,17.529,22.12,38.955,22.12c21.424,0,38.247-21.217,38.953-22.12l1.443-1.847L79.351,38.549z M40.398,58.364    c-15.068,0-28.22-13.046-32.643-17.967c4.425-4.922,17.576-17.966,32.643-17.966c15.066,0,28.218,13.045,32.642,17.966    C68.614,45.319,55.463,58.364,40.398,58.364z" />
            <path
                d="M40.397,23.983c-9.052,0-16.416,7.363-16.416,16.414c0,9.053,7.364,16.417,16.416,16.417s16.416-7.364,16.416-16.417    C56.813,31.346,49.449,23.983,40.397,23.983z M40.397,50.813c-5.744,0-10.416-4.673-10.416-10.417    c0-5.742,4.672-10.414,10.416-10.414c5.743,0,10.416,4.672,10.416,10.414C50.813,46.14,46.14,50.813,40.397,50.813z" />
        </g>
    </g>
</svg>
</sp>



</a>
</td >
</tr > `;

        }
    } else if (productId == 249139) {
        output += `<tr ><td>${element.startCountry}</td>
<td>${element.insurancename}</td>
<td class="p-relative">
<div class="icon cursor-pointer" onclick="showIconDetail(this)">
<svg width="6" height="20" viewBox="0 0 6 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z"
        fill="#767676"></path>
</svg></div>
<a href="#1-${id}" class="iconsDetail unvisible" onclick="backToList(this,'passenger','product')">
<span class="iconItem"></span>
<span class="title">مشاهده</span><svg
    fill="#000000" height="15px" width="15px"
    version="1.1" id="Capa_1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 80.794 80.794"
    xml:space="preserve">
    <g>
        <g>
            <path
                d="M79.351,38.549c-0.706-0.903-17.529-22.119-38.953-22.119c-21.426,0-38.249,21.216-38.955,22.119L0,40.396l1.443,1.847    c0.706,0.903,17.529,22.12,38.955,22.12c21.424,0,38.247-21.217,38.953-22.12l1.443-1.847L79.351,38.549z M40.398,58.364    c-15.068,0-28.22-13.046-32.643-17.967c4.425-4.922,17.576-17.966,32.643-17.966c15.066,0,28.218,13.045,32.642,17.966    C68.614,45.319,55.463,58.364,40.398,58.364z" />
            <path
                d="M40.397,23.983c-9.052,0-16.416,7.363-16.416,16.414c0,9.053,7.364,16.417,16.416,16.417s16.416-7.364,16.416-16.417    C56.813,31.346,49.449,23.983,40.397,23.983z M40.397,50.813c-5.744,0-10.416-4.673-10.416-10.417    c0-5.742,4.672-10.414,10.416-10.414c5.743,0,10.416,4.672,10.416,10.414C50.813,46.14,46.14,50.813,40.397,50.813z" />
        </g>
    </g>
</svg>
</sp>



</a>
</td >
</tr > `
    } else if (productId == 139) {
        for (const item of element) {
            output += `<tr ><td>${item.startCountry}</td>
        <td>${item.insurancename}</td>
        <td class="p-relative">
        <div class="icon cursor-pointer" onclick="showIconDetail(this)">
        <svg width="6" height="20" viewBox="0 0 6 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path d="M3.00717 7.80503C1.81669
        7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
        12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
        10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
        2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
        4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
        0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
        0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
        20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
        17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
        15.6099 5.15002 16.5855 5.15002 17.805Z"
                fill="#767676"></path>
        </svg></div>
        <a href="#${item.index}-${id}" class="iconsDetail unvisible" onclick="backToList(this,'passenger','product')">
        <span class="iconItem"></span>
        <span class="title">مشاهده</span><svg
            fill="#000000" height="15px" width="15px"
            version="1.1" id="Capa_1"
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 80.794 80.794"
            xml:space="preserve">
            <g>
                <g>
                    <path
                        d="M79.351,38.549c-0.706-0.903-17.529-22.119-38.953-22.119c-21.426,0-38.249,21.216-38.955,22.119L0,40.396l1.443,1.847    c0.706,0.903,17.529,22.12,38.955,22.12c21.424,0,38.247-21.217,38.953-22.12l1.443-1.847L79.351,38.549z M40.398,58.364    c-15.068,0-28.22-13.046-32.643-17.967c4.425-4.922,17.576-17.966,32.643-17.966c15.066,0,28.218,13.045,32.642,17.966    C68.614,45.319,55.463,58.364,40.398,58.364z" />
                    <path
                        d="M40.397,23.983c-9.052,0-16.416,7.363-16.416,16.414c0,9.053,7.364,16.417,16.416,16.417s16.416-7.364,16.416-16.417    C56.813,31.346,49.449,23.983,40.397,23.983z M40.397,50.813c-5.744,0-10.416-4.673-10.416-10.417    c0-5.742,4.672-10.414,10.416-10.414c5.743,0,10.416,4.672,10.416,10.414C50.813,46.14,46.14,50.813,40.397,50.813z" />
                </g>
            </g>
        </svg>
        </sp>
        
        
        
        </a>
        </td >
        </tr > `

        }
    } else if (productId == 250 || productId == 251250) {
        output += `<tr ><td>${element.startCountry}</td>
<td>${element.visaname}</td>
<td>${element.type}</td>
<td>${element.application}</td>
<td class="p-relative">
<div class="icon cursor-pointer" onclick="showIconDetail(this)">
<svg width="6" height="20" viewBox="0 0 6 20"
fill="none"
xmlns="http://www.w3.org/2000/svg">
<path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z"
fill="#767676"></path>
</svg></div>
<a href="#1-${id}" class="iconsDetail unvisible" onclick="backToList(this,'passenger','product')">
<span class="iconItem"></span>
<span class="title">مشاهده</span><svg
fill="#000000" height="15px" width="15px"
version="1.1" id="Capa_1"
xmlns="http://www.w3.org/2000/svg"
xmlns:xlink="http://www.w3.org/1999/xlink"
viewBox="0 0 80.794 80.794"
xml:space="preserve">
<g>
<g>
<path
d="M79.351,38.549c-0.706-0.903-17.529-22.119-38.953-22.119c-21.426,0-38.249,21.216-38.955,22.119L0,40.396l1.443,1.847    c0.706,0.903,17.529,22.12,38.955,22.12c21.424,0,38.247-21.217,38.953-22.12l1.443-1.847L79.351,38.549z M40.398,58.364    c-15.068,0-28.22-13.046-32.643-17.967c4.425-4.922,17.576-17.966,32.643-17.966c15.066,0,28.218,13.045,32.642,17.966    C68.614,45.319,55.463,58.364,40.398,58.364z" />
<path
d="M40.397,23.983c-9.052,0-16.416,7.363-16.416,16.414c0,9.053,7.364,16.417,16.416,16.417s16.416-7.364,16.416-16.417    C56.813,31.346,49.449,23.983,40.397,23.983z M40.397,50.813c-5.744,0-10.416-4.673-10.416-10.417    c0-5.742,4.672-10.414,10.416-10.414c5.743,0,10.416,4.672,10.416,10.414C50.813,46.14,46.14,50.813,40.397,50.813z" />
</g>
</g>
</svg>
</sp>



</a>
</td >
</tr > `
    } else if (productId == 249250) {
        for (const item of element) {


            output += `<tr ><td>${item.startCountry}</td>
<td>${item.visaname}</td>
<td>${item.type}</td>
<td>${item.application}</td>
<td class="p-relative">
<div class="icon cursor-pointer" onclick="showIconDetail(this)">
<svg width="6" height="20" viewBox="0 0 6 20"
fill="none"
xmlns="http://www.w3.org/2000/svg">
<path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z"
fill="#767676"></path>
</svg></div>
<a href="#${item.index}-${id}" class="iconsDetail unvisible" onclick="backToList(this,'passenger','product')">
<span class="iconItem"></span>
<span class="title">مشاهده</span><svg
fill="#000000" height="15px" width="15px"
version="1.1" id="Capa_1"
xmlns="http://www.w3.org/2000/svg"
xmlns:xlink="http://www.w3.org/1999/xlink"
viewBox="0 0 80.794 80.794"
xml:space="preserve">
<g>
<g>
<path
d="M79.351,38.549c-0.706-0.903-17.529-22.119-38.953-22.119c-21.426,0-38.249,21.216-38.955,22.119L0,40.396l1.443,1.847    c0.706,0.903,17.529,22.12,38.955,22.12c21.424,0,38.247-21.217,38.953-22.12l1.443-1.847L79.351,38.549z M40.398,58.364    c-15.068,0-28.22-13.046-32.643-17.967c4.425-4.922,17.576-17.966,32.643-17.966c15.066,0,28.218,13.045,32.642,17.966    C68.614,45.319,55.463,58.364,40.398,58.364z" />
<path
d="M40.397,23.983c-9.052,0-16.416,7.363-16.416,16.414c0,9.053,7.364,16.417,16.416,16.417s16.416-7.364,16.416-16.417    C56.813,31.346,49.449,23.983,40.397,23.983z M40.397,50.813c-5.744,0-10.416-4.673-10.416-10.417    c0-5.742,4.672-10.414,10.416-10.414c5.743,0,10.416,4.672,10.416,10.414C50.813,46.14,46.14,50.813,40.397,50.813z" />
</g>
</g>
</svg>
</sp>



</a>
</td >
</tr > `
        }
    } else if (productId == 501) {
        for (const item of element) {
            output += `<tr ><td>${item.startCity ? item.startCity : item.transfer_name}</td>
<td>${item.servicename ? item.servicename : item.transfer_name}</td>
<td class="p-relative">
<div class="icon cursor-pointer" onclick="showIconDetail(this)">
<svg width="6" height="20" viewBox="0 0 6 20"
fill="none"
xmlns="http://www.w3.org/2000/svg">
<path d="M3.00717 7.80503C1.81669
7.80503 0.86431 8.78064 0.86431 10.0002C0.86431 11.2197 1.81669
12.1953 3.00717 12.1953C4.19764 12.1953 5.15002 11.2197 5.15002
10.0002C5.15002 8.78064 4.19764 7.80503 3.00717 7.80503ZM5.15002
2.19527C5.15002 3.41479 4.19764 4.3904 3.00717 4.3904C1.81669
4.3904 0.86431 3.41479 0.86431 2.19527C0.86431 0.975762 1.81669
0.000152588 3.00717 0.000152588C4.19764 0.000152588 5.15002
0.975762 5.15002 2.19527ZM5.15002 17.805C5.15002 19.0245 4.19764
20.0002 3.00717 20.0002C1.81669 20.0002 0.86431 19.0245 0.86431
17.805C0.86431 16.5855 1.81669 15.6099 3.00717 15.6099C4.19764
15.6099 5.15002 16.5855 5.15002 17.805Z"
fill="#767676"></path>
</svg></div>
<a href="#${item.index}-${id}" class="iconsDetail unvisible" onclick="backToList(this,'passenger','product')">
<span class="iconItem"></span>
<span class="title">مشاهده</span><svg
fill="#000000" height="15px" width="15px"
version="1.1" id="Capa_1"
xmlns="http://www.w3.org/2000/svg"
xmlns:xlink="http://www.w3.org/1999/xlink"
viewBox="0 0 80.794 80.794"
xml:space="preserve">
<g>
<g>
<path
d="M79.351,38.549c-0.706-0.903-17.529-22.119-38.953-22.119c-21.426,0-38.249,21.216-38.955,22.119L0,40.396l1.443,1.847    c0.706,0.903,17.529,22.12,38.955,22.12c21.424,0,38.247-21.217,38.953-22.12l1.443-1.847L79.351,38.549z M40.398,58.364    c-15.068,0-28.22-13.046-32.643-17.967c4.425-4.922,17.576-17.966,32.643-17.966c15.066,0,28.218,13.045,32.642,17.966    C68.614,45.319,55.463,58.364,40.398,58.364z" />
<path
d="M40.397,23.983c-9.052,0-16.416,7.363-16.416,16.414c0,9.053,7.364,16.417,16.416,16.417s16.416-7.364,16.416-16.417    C56.813,31.346,49.449,23.983,40.397,23.983z M40.397,50.813c-5.744,0-10.416-4.673-10.416-10.417    c0-5.742,4.672-10.414,10.416-10.414c5.743,0,10.416,4.672,10.416,10.414C50.813,46.14,46.14,50.813,40.397,50.813z" />
</g>
</g>
</svg>
</sp>



</a>
</td >
</tr > `
        }
    }
    return output;

}

//  to upper case
const upperCaseKey = (element) => {
    const element_splited = element.value.split(" ");
    for (var i = 0; i < element_splited.length; i++) {
        element_splited[i] = element_splited[i].charAt(0).toUpperCase() + element_splited[i].slice(
            1);

    }
    element.value = element_splited.join(" ");

}
//  validate lenght
const lenKeyValidate = (event, element) => {
    try {
        if (document.querySelector(".form-body-content.passenger").querySelector(
            ".len-validate")) {
            document.querySelector(".form-body-content.passenger").querySelector(".len-validate")
                .remove();
        };


        if (element.value.length < 2) {
            element.classList.add("notChecked-validate");
            document.querySelector(".form-body-content.passenger").querySelector(
                ".data-parent-container").insertAdjacentHTML('beforebegin',
                    `<div class="validate-alert len-validate">* نام  باید بیشتر از 1 کاراکتر باشد.</div > `
                )
            // document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

        } else {
            element.classList.remove("notChecked-validate");
        }


    } catch (err) {
        console.error('lenKeyValidate=' + err.lineNumber + ',' + err.message);
    }
}
//  validate english key
const englishKeyValidate = (event, element) => {
    try {
        if (document.querySelector(".form-body-content.product").querySelector(
            ".key-validate")) {
            document.querySelector(".form-body-content.product").querySelector(".key-validate")
                .remove();
        };
        var regex = new RegExp("^[A-Za-z0-9 _]+$");
        var key = event.key;
        if (!regex.test(key)) {
            element.classList.add("notChecked-validate");
            document.querySelector(".product-onewayFilght").insertAdjacentHTML('beforebegin',
                `<div class="validate-alert key-validate">* صفحه کلید را به انگلیسی تغییر دهید.</div > `
            )
            document.querySelector(".product-onewayFilght").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

        }
        else {
            element.classList.remove("notChecked-validate");
        }

    } catch (err) {
        console.error('englishKeyValidate=' + err.lineNumber + ',' + err.message);
    }
}
//  validate phone key
const phoneKeyValidate = (element) => {
    try {
        if (element.value !== '-') {
            if (element.closest(".form-body-content").querySelector(".phone-validate")) {
                element.closest(".form-body-content").querySelector(
                    ".phone-validate")
                    .remove();
            };
            var regex = new RegExp("^[1-9][0-9]{9,10}$");
            if (!regex.test(element.value)) {
                element.classList.add("notChecked-validate");
                element.closest(".form-body-content").querySelector(".data-parent-container").insertAdjacentHTML('beforebegin',
                    `<div class="validate-alert phone-validate">* تلفن ثابت باید با کد شهر شروع شود.</div > `
                )
                document.querySelector(".form-body-content").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });
            } else {
                element.classList.remove("notChecked-validate");
            }
        }

    } catch (err) {
        console.error('phoneKeyValidate=' + err.lineNumber + ',' + err.message);
    }
}
//  validate mobile key
const mobileKeyValidate = (element) => {
    try {
        if (element.closest(".form-body-content").querySelector(".mobile-validate")) {
            element.closest(".form-body-content").querySelector(
                ".mobile-validate")
                .remove();
        };
        var regex = new RegExp("^9([0123645789]{9})$");
        if (!regex.test(element.value)) {
            element.classList.add("notChecked-validate");
            element.closest(".form-body-content").querySelector(".data-parent-container").insertAdjacentHTML('beforebegin',
                `<div class="validate-alert mobile-validate">* تلفن همراه باید با 9 شروع شده و بیش از 10 رقم نباشد.</div > `
            )
            document.querySelector(".form-body-content").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
            element.classList.remove("notChecked-validate");
        }

    }
    catch (err) {
        console.error('mobileKeyValidate=' + err.lineNumber + ',' + err.message);
    }
}

//  validate national key
const nationalCodeValidate = (element) => {
    try {
        if (document.querySelector(".form-body-content.passenger").querySelector(
            ".nationalCode-validate")) {
            document.querySelector(".form-body-content.passenger").querySelector(
                ".nationalCode-validate")
                .remove();
        };
        var checkArray = 0;
        for (j = 0; j < 10; j++) {
            if (element.value[0] == element.value[j]) {
                checkArray++
            }
        }
        if (checkArray < 10) {
            var check = parseFloat(element.value[9]);
            var sum = 0;
            var index;
            for (index = 0; index < 9; index++) {
                sum += parseFloat(element.value[index]) * (10 - index);
            }
            sum %= 11;
            if ((sum < 2 && check == sum) || (sum >= 2 && check + sum == 11)) {
                element.classList.remove("notChecked-validate");
            } else {
                element.classList.add("notChecked-validate");
                document.querySelector(".form-body-content.passenger").querySelector(
                    ".data-parent-container").insertAdjacentHTML('beforebegin',
                        `<div class="validate-alert nationalCode-validate">* کد ملی صحیح نیست.</div > `
                    )
                // document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        } else {
            element.classList.add("notChecked-validate");
            document.querySelector(".form-body-content.passenger").querySelector(
                ".data-parent-container").insertAdjacentHTML('beforebegin',
                    `<div class="validate-alert nationalCode-validate">* کد ملی صحیح نیست.</div > `
                )
            // document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });



        }
    } catch (err) {
        console.error('nationalCodeValidate=' + err.lineNumber + ',' + err.message);
    }
}

//  validate passport key
const passportCodeValidate = (element) => {
    try {

        if (document.querySelector(".form-body-content.passenger").querySelector(
            ".passportCode-validate")) {
            document.querySelector(".form-body-content.passenger").querySelector(
                ".passportCode-validate")
                .remove();
        };
        if (element.closest("fieldset").querySelector(".nationalityId").value == 1002236) {
            var regex = /^[a-zA-Z]{1}[0-9]{8}$/;
            if (!regex.test(element.value)) {
                element.classList.add("notChecked-validate");
                document.querySelector(".form-body-content.passenger").querySelector(
                    ".data-parent-container").insertAdjacentHTML('beforebegin',
                        `<div class="validate-alert passportCode-validate">* شماره گذرنامه صحیح نیست.</div > `
                    )
                // document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

            } else {
                element.classList.remove("notChecked-validate");
            }
        } else if (element.closest("fieldset").querySelector(".nationalityId").value == 1002168 || element.closest("fieldset").querySelector(".nationalityId").value == 1002042 || element.closest("fieldset").querySelector(".nationalityId").value == 1002147 || element.closest("fieldset").querySelector(".nationalityId").value == 1002212) {
            if (element.value.length < 8) {
                element.classList.add("notChecked-validate");
                document.querySelector(".form-body-content.passenger").querySelector(
                    ".data-parent-container").insertAdjacentHTML('beforebegin',
                        `<div class="validate-alert passportCode-validate">* شماره گذرنامه صحیح نیست.</div > `
                    )
                isValid = false;
                // document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

            } else {
                element.classList.remove("notChecked-validate");
            }
        } else {
            if (element.value.length < 9) {
                element.classList.add("notChecked-validate");
                document.querySelector(".form-body-content.passenger").querySelector(
                    ".data-parent-container").insertAdjacentHTML('beforebegin',
                        `<div class="validate-alert passportCode-validate">* شماره گذرنامه صحیح نیست.</div > `
                    )
                // document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });

            } else {
                element.classList.remove("notChecked-validate");
            }
        }

    } catch (err) {
        console.error('passportCodeValidate=' + err.lineNumber + ',' + err.message);
    }
}

//  prev step
const prevStep = async (element) => {
    try {
        await document.querySelector(`.form-body-content.${element.dataset.stepShow}`).classList
            .remove("unvisible");
        document.querySelector(`.form-body-content.${element.dataset.stepHide}`).classList.add(
            "unvisible");
        document.querySelector(".data-body-btn.next").dataset.stepShow = element.dataset
            .stepHide;
        document.querySelector(".data-body-btn.next").dataset.stepHide = element.dataset
            .stepShow;
        document.querySelector(".data-body-btn.cancel").dataset.step = element.dataset
            .stepShow;
        document.querySelector(`.step-content.${element.dataset.stepHide}`).classList.remove(
            "active-step");
        document.querySelector(`.step-content.${element.dataset.stepShow}`).classList.add(
            "active-step");
        if (document.querySelector(`.form-body-content.${element.dataset.stepHide}`).querySelector(
            ".validate-alert")) {
            document.querySelector(`.form-body-content.${element.dataset.stepHide}`).querySelector(
                ".validate-alert")
                .remove();
        };

        document.querySelector(`.form-body-content.${element.dataset.stepHide}`).querySelectorAll(
            "input").forEach(e => {

                if (e.classList.contains("invalid-data")) {
                    e.classList.remove("invalid-data");
                }
                if (e.classList.contains("notChecked-validate")) {
                    e.classList.remove("notChecked-validate");
                }
            })


        if (element.dataset.stepShow == 'buyer') {
            element.classList.add("not-ative");
            element.removeAttribute("onclick");
        }
        if (element.dataset.stepShow !== 'summary') {
            document.querySelector(".data-body-btn.next").innerText = "رفتن به مرحله بعد";
            document.querySelector(".data-body-btn.cancel").innerText = "لغو مرحله فعلی";
        }
        if (document.querySelector(
            `.step-content.${element.dataset.stepShow}`).previousElementSibling) {
            element.dataset.stepShow = document.querySelector(
                `.step-content.${element.dataset.stepShow}`).previousElementSibling.dataset
                .keyStep;
        }

        element.dataset.stepHide = document.querySelector(".data-body-btn.next").dataset
            .stepHide;
        const elementsPrev = document.querySelectorAll(".form-body-content:not(.unvisible)");
        if (window.innerWidth < 1024 && elementsPrev.length > 0) {
            elementsPrev[0].scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    } catch (err) {
        console.error('prevStep=' + err.lineNumber + ',' + err.message);
    }
}
//  toggle fieldset
const toggleSectionContent = async (element) => {
    try {
        await element.closest("fieldset").querySelector(".toggle-container").classList.toggle(
            "unvisible");
        element.querySelector(".toggle-icon").classList.toggle("toggle-arrow");
    } catch (err) {
        console.error('toggleSectionContent=' + err.lineNumber + ',' + err.message);
    }

}
//  filter data
const autoCompleteFilter = (element, type) => {
    try {
        if (!element.closest(".data-body-container").querySelector(`.${type}`).classList.contains("drop-item-toggle")) {
            element.closest(".data-body-container").querySelector(`.${type}`).classList.add("drop-item-toggle")
        }

        let count = 0;

        element.closest(".data-body-container").querySelector(`.${type}`).querySelectorAll("li").forEach(e => {
            if (e.dataset.value ? e.dataset.value.toLowerCase().includes(element.value.toLowerCase()) || e.dataset.id.toLowerCase().includes(element.value.toLowerCase()) : e.innerText.toLowerCase().includes(element.value.toLowerCase())) {
                count++;
                e.classList.remove('unvisible')
            } else {
                e.classList.add('unvisible')
            }
        })

        if (count == 0) {
            element.closest(".data-body-container").querySelector(`.${type}`).insertAdjacentHTML('beforeend', `<li class="nodata" data-value="" data-id=""> موردی یافت نشد</li>`)
        } else {
            if (element.closest(".data-body-container").querySelector(`.${type}`).querySelector(".nodata")) { element.closest(".data-body-container").querySelector(`.${type}`).querySelector(".nodata").remove() }

        }
    } catch (err) {
        console.error('autoCompleteFilter=' + err.lineNumber + ',' + err.message);
    }

}
//  confirm data
const confirmDate = (element) => {
    try {
        var isValid = true;
        element.closest(".data-body-container").querySelectorAll(".date-items-content").forEach(e => {
            if (!e.classList.contains("unvisible")) {
                e.querySelectorAll(".date-item").forEach(ie => {
                    if (ie.querySelector("input").dataset.id == '') {
                        ie.querySelector("input").classList.add('invalid-data')
                        isValid = false;
                    } else {
                        ie.querySelector("input").classList.remove('invalid-data')
                    }
                })


            }


        })
        if (isValid) {
            var convertedDate;
            element.closest(".data-body-container").querySelectorAll(".date-items-content").forEach(e => {
                if (!e.classList.contains("unvisible")) {
                    element.closest(".data-body-container").querySelector(".data-input").value = e.querySelector(".year").dataset.id + '-' + e.querySelector(".month").dataset.id + '-' + e.querySelector(".day").dataset.id
                    if (e.classList.contains("external")) {
                        convertedDate = convertGregorianToJalali(`${parseInt(e.querySelector(".year").dataset.id)}`, `${parseInt(e.querySelector(".month").dataset.id)}`, `${parseInt(e.querySelector(".day").value)}`)

                    } else {
                        convertedDate = JalaliDate.convertJalaliToGregorian(`${parseInt(e.querySelector(".year").dataset.id)}`, `${parseInt(e.querySelector(".month").dataset.id)}`, `${parseInt(e.querySelector(".day").value)}`)
                    }

                }
            })
            switch (parseInt(convertedDate.split("-")[1])) {
                case 1:
                    month_fa = "فروردین";
                    month_en = "January";
                    break;
                case 2:
                    month_fa = "اردیبهشت";
                    month_en = "February";
                    break;
                case 3:
                    month_fa = "خرداد";
                    month_en = "March";
                    break;
                case 4:
                    month_fa = "تیر";
                    month_en = "April";
                    break;
                case 5:
                    month_fa = "مرداد";
                    month_en = "May";
                    break;
                case 6:
                    month_fa = "شهریور";
                    month_en = "June";
                    break;
                case 7:
                    month_fa = "مهر";
                    month_en = "July";
                    break;
                case 8:
                    month_fa = "آبان";
                    month_en = "August";
                    break;
                case 9:
                    month_fa = "آذر";
                    month_en = "September";
                    break;
                case 10:
                    month_fa = "دی";
                    month_en = "October";
                    break;
                case 11:
                    month_fa = "بهمن";
                    month_en = "November";
                    break;
                case 12:
                    month_fa = "اسفند";
                    month_en = "December";
                    break;
            };
            element.closest(".data-body-container").querySelectorAll(".date-items-content").forEach(e => {
                if (e.classList.contains("unvisible")) {
                    e.querySelector(".year").dataset.id = convertedDate.split("-")[0];
                    e.querySelector(".year").value = convertedDate.split("-")[0];
                    e.querySelector(".month").dataset.id = convertedDate.split("-")[1];
                    e.querySelector(".day").dataset.id = convertedDate.split("-")[2];
                    e.querySelector(".day").value = convertedDate.split("-")[2];
                    if (e.classList.contains("external")) {
                        e.querySelector(".month").value = month_en;
                    } else {
                        e.querySelector(".month").value = month_fa;
                    }
                }
            })
            element.closest(".data-body-container").querySelector(".drop-date-item").classList.remove('drop-item-toggle');


        }
    } catch (err) {
        console.error('confirmDate=' + err.lineNumber + ',' + err.message);
    }


}
// covert date
convertGregorianToJalali = (gy, gm, gd) => {
    let day = parseInt(gd);
    let month = parseInt(gm);
    let year = parseInt(gy);
    if (year == 0) {
        year = 2000;
    }
    if (year < 100) {
        year += 1900;
    }
    y = 1;
    for (i = 0; i < 3000; i += 4) {
        if (year == i) {
            y = 2;
        }
    }
    for (i = 1; i < 3000; i += 4) {
        if (year == i) {
            y = 3;
        }
    }
    if (y == 1) {
        year -= ((month < 3) || ((month == 3) && (day < 21))) ? 622 : 621;
        switch (month) {
            case 1:
                (day < 21) ? (month = 10, day += 10) : (month = 11, day -= 20);
                break;
            case 2:
                (day < 20) ? (month = 11, day += 11) : (month = 12, day -= 19);
                break;
            case 3:
                (day < 21) ? (month = 12, day += 9) : (month = 1, day -= 20);
                break;
            case 4:
                (day < 21) ? (month = 1, day += 11) : (month = 2, day -= 20);
                break;
            case 5:
            case 6:
                (day < 22) ? (month -= 3, day += 10) : (month -= 2, day -= 21);
                break;
            case 7:
            case 8:
            case 9:
                (day < 23) ? (month -= 3, day += 9) : (month -= 2, day -= 22);
                break;
            case 10:
                (day < 23) ? (month = 7, day += 8) : (month = 8, day -= 22);
                break;
            case 11:
            case 12:
                (day < 22) ? (month -= 3, day += 9) : (month -= 2, day -= 21);
                break;
            default:
                break;
        }
    }
    if (y == 2) {
        year -= ((month < 3) || ((month == 3) && (day < 20))) ? 622 : 621;
        switch (month) {
            case 1:
                (day < 21) ? (month = 10, day += 10) : (month = 11, day -= 20);
                break;
            case 2:
                (day < 20) ? (month = 11, day += 11) : (month = 12, day -= 19);
                break;
            case 3:
                (day < 20) ? (month = 12, day += 10) : (month = 1, day -= 19);
                break;
            case 4:
                (day < 20) ? (month = 1, day += 12) : (month = 2, day -= 19);
                break;
            case 5:
                (day < 21) ? (month = 2, day += 11) : (month = 3, day -= 20);
                break;
            case 6:
                (day < 21) ? (month = 3, day += 11) : (month = 4, day -= 20);
                break;
            case 7:
                (day < 22) ? (month = 4, day += 10) : (month = 5, day -= 21);
                break;
            case 8:
                (day < 22) ? (month = 5, day += 10) : (month = 6, day -= 21);
                break;
            case 9:
                (day < 22) ? (month = 6, day += 10) : (month = 7, day -= 21);
                break;
            case 10:
                (day < 22) ? (month = 7, day += 9) : (month = 8, day -= 21);
                break;
            case 11:
                (day < 21) ? (month = 8, day += 10) : (month = 9, day -= 20);
                break;
            case 12:
                (day < 21) ? (month = 9, day += 10) : (month = 10, day -= 20);
                break;
            default:
                break;
        }
    }
    if (y == 3) {
        year -= ((month < 3) || ((month == 3) && (day < 21))) ? 622 : 621;
        switch (month) {
            case 1:
                (day < 20) ? (month = 10, day += 11) : (month = 11, day -= 19);
                break;
            case 2:
                (day < 19) ? (month = 11, day += 12) : (month = 12, day -= 18);
                break;
            case 3:
                (day < 21) ? (month = 12, day += 10) : (month = 1, day -= 20);
                break;
            case 4:
                (day < 21) ? (month = 1, day += 11) : (month = 2, day -= 20);
                break;
            case 5:
            case 6:
                (day < 22) ? (month -= 3, day += 10) : (month -= 2, day -= 21);
                break;
            case 7:
            case 8:
            case 9:
                (day < 23) ? (month -= 3, day += 9) : (month -= 2, day -= 22);
                break;
            case 10:
                (day < 23) ? (month = 7, day += 8) : (month = 8, day -= 22);
                break;
            case 11:
            case 12:
                (day < 22) ? (month -= 3, day += 9) : (month -= 2, day -= 21);
                break;
            default:
                break;
        }
    }

    return year + "-" + month + "-" + day;

}

JalaliDate = {
    g_days_in_month: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    j_days_in_month: [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29]
}
JalaliDate.convertJalaliToGregorian = function (j_y, j_m, j_d) {
    j_y = parseInt(j_y);
    j_m = parseInt(j_m);
    j_d = parseInt(j_d);
    var jy = j_y - 979;
    var jm = j_m - 1;
    var jd = j_d - 1;

    var j_day_no = 365 * jy + parseInt(jy / 33) * 8 + parseInt((jy % 33 + 3) / 4);
    for (var i = 0; i < jm; ++i) j_day_no += JalaliDate.j_days_in_month[i];

    j_day_no += jd;

    var g_day_no = j_day_no + 79;

    var gy = 1600 + 400 * parseInt(g_day_no / 146097); /* 146097 = 365*400 + 400/4-400/100 + 400/400 */
    g_day_no = g_day_no % 146097;

    var leap = true;
    if (g_day_no >= 36525) /* 36525 = 365*100 + 100/4 */ {
        g_day_no--;
        gy += 100 * parseInt(g_day_no / 36524); /* 36524 = 365*100 + 100/4-100/100 */
        g_day_no = g_day_no % 36524;

        if (g_day_no >= 365) g_day_no++;
        else leap = false;
    }

    gy += 4 * parseInt(g_day_no / 1461); /* 1461 = 365*4 + 4/4 */
    g_day_no %= 1461;

    if (g_day_no >= 366) {
        leap = false;

        g_day_no--;
        gy += parseInt(g_day_no / 365);
        g_day_no = g_day_no % 365;
    }

    for (var i = 0; g_day_no >= JalaliDate.g_days_in_month[i] + (i == 1 && leap); i++)
        g_day_no -= JalaliDate.g_days_in_month[i] + (i == 1 && leap);
    var gm = i + 1;
    var gd = g_day_no + 1;

    gm = gm < 10 ? "0" + gm : gm;
    gd = gd < 10 ? "0" + gd : gd;
    return gy + "-" + gm + "-" + gd;

}

//  auto search
const autoCompleteSearch = (event, element, type, lang, rkey, provider, status, functype, delay =
    300) => {
    try {
        let timeoutId;
        const later = function () {
            timeoutId = null;
            element.closest(".data-answer-container").querySelector(".data-id").value = "";
            if (event.target.value.length > 2) {
                document.querySelectorAll(".OnRendered-content").forEach(e => e.classList
                    .remove("OnRendered-content"));
                element.closest(".data-answer-container").querySelector(".data-loading")
                    .classList.remove("unvisible");
                element.closest(".data-answer-container").querySelector(".drop-item")
                    .innerHTML = "";
                element.closest(".data-answer-container").classList.add("OnRendered-content");
                if (rkey) {
                    $bc.setSource(`db.autoSearchRkey`, [{
                        "term": event.target.value,
                        "type": type,
                        "lang": lang,
                        "provider": provider,
                        "status": status,
                        "functype": functype,
                        "run": true
                    }]);
                } else if (type == 'شرکت های هواپیمایی' || type == 'airlines') {
                    $bc.setSource(`db.airlineAutoSearch`, [{
                        "term": event.target.value,
                        "type": type,
                        "lang": lang,
                        "run": true
                    }]);

                } else if (type == 'airports') {
                    $bc.setSource(`db.airportsAutoSearch`, [{
                        "term": event.target.value,
                        "run": true
                    }]);

                }
                else {
                    $bc.setSource(`db.autoSearch`, [{
                        "term": event.target.value,
                        "type": type,
                        "lang": lang,
                        "run": true
                    }]);
                }

            } else {
                element.closest(".data-answer-container").querySelector(".drop-item").classList.remove("drop-item-toggle");
            }
        };
        clearTimeout(timeoutId);
        timeoutId = setTimeout(later, delay);
    } catch (err) {
        console.error('autoCompleteSearch=' + err.lineNumber + ',' + err.message);
    }

}
//  processed auto search
async function onProcessedAutoSearch(args) {
    const response = args.response;
    if (response.status == 200) {
        if (document.querySelector(".OnRendered-content")) {
            document.querySelector(".OnRendered-content").querySelector(".data-loading").classList
                .add("unvisible");
        };
        const responseJson = await response.json();
        if (responseJson.msg || responseJson.error) {
            console.log('no-data')
        } else {
            let output = "";
            if (responseJson.length > 0) {
                for (const element of responseJson) {
                    output +=
                        `<li onclick = "selectDropItem(this)" data-id="${element.id}" data-image="${element.image}" data-value="${element.value}"> ${element.value}</li> `

                };
            } else {
                output +=
                    `<li>موردی یافت نشد</li> `
            }

            document.querySelector(".OnRendered-content").querySelector(".drop-item").innerHTML =
                output;
            document.querySelector(".OnRendered-content").querySelector(".drop-item").classList
                .add("drop-item-toggle");
            document.querySelector(".OnRendered-content").classList.remove("OnRendered-content");
        }

    }
}
//  processed auto search(airlines)
async function onProcessedAirlinesImage(args) {
    const response = args.response;
    if (response.status == 200) {
        const responseJson = await response.json();
        if (responseJson.msg || responseJson.error) {
            console.log('no-data')
        } else {
            document.querySelector(".OnRendered-airlineImage").value = responseJson[0].originalImage;
            document.querySelector(".OnRendered-airlineImage").classList.remove("OnRendered-airlineImage");
        }

    }
}
//  processed auto search(hotel)
async function onProcessedAutoSearchHotel(args) {
    const response = args.response;
    if (response.status == 200) {
        if (document.querySelector(".OnRendered-content")) {
            document.querySelector(".OnRendered-content").querySelector(".data-loading").classList.add("unvisible");
        };
        const responseJson = await response.json();
        if (responseJson.msg || responseJson.errorid) {
            console.log('no-data')
        } else {
            let output = "";
            let data = responseJson.sources[0].data
            if (data.length > 0) {

                for (const element of data) {
                    if (element.usedForId) {
                        output +=
                            `<li onclick = "selectDropItem(this)"  data-id="${element.usedForId}" data-star="${element.prp_1361}" data-value="${element.prp_1360}" data-image="${element.prp_54283}"> ${element.prp_1360}</li> `

                    }
                }
            } else {
                output +=
                    `<li>موردی یافت نشد</li> `
            }

            document.querySelector(".OnRendered-content").querySelector(".drop-item").innerHTML = output;

            document.querySelector(".OnRendered-content").querySelector(".drop-item").classList.add(
                "drop-item-toggle");
            document.querySelector(".OnRendered-content").classList.remove("OnRendered-content");
        }
    }
}
//  processed auto search(airport)
async function onProcessedAutoSearchAirports(args) {
    const response = args.response;
    if (response.status == 200) {
        if (document.querySelector(".OnRendered-content")) {
            document.querySelector(".OnRendered-content").querySelector(".data-loading").classList.add("unvisible");
        };
        const responseJson = await response.json();
        if (responseJson.msg || responseJson.errorid) {
            console.log('no-data')
        } else {
            let output = "";
            let data = responseJson.sources[0].data
            if (data.length > 0) {

                for (const element of data) {
                    if (element.usedForId) {
                        output +=
                            `<li onclick = "selectDropItem(this)"  data-id="${element.usedForId}" data-value="${element.prp_2718}"> ${element.prp_2718}</li> `

                    }
                }
            } else {
                output +=
                    `<li>موردی یافت نشد</li> `
            }

            document.querySelector(".OnRendered-content").querySelector(".drop-item").innerHTML = output;

            document.querySelector(".OnRendered-content").querySelector(".drop-item").classList.add(
                "drop-item-toggle");
            document.querySelector(".OnRendered-content").classList.remove("OnRendered-content");
        }
    }
}
//  set index
const setInputIndex = (element, index, id, parentIndex) => {
    element.querySelectorAll("input").forEach(e => {


        if (!e.readOnly && (e.getAttribute("data-name") !== null)) {
            if (e.getAttribute("name") !== null) {
                if (e.getAttribute("name").length > 0) {
                    setInputIndexName(e, index, id, parentIndex)
                }

            }
        } else {
            if (e.classList.contains("date-picker-input") || e.classList.contains("timepicker-ui-input") || e.classList.contains("readonly-data") || e.classList.contains("check-empty")) {
                setInputIndexName(e, index, id, parentIndex)
            }
        }

    });
}
//  set name
const setInputIndexName = (e, index, id, parentIndex) => {
    try {
        if (e.getAttribute("name")) {
            let splited_name = e.getAttribute("name").split("__");
            if (splited_name.length > 1) {

                if (splited_name.length > 2) {
                    if (id == "tourHotel-product") {
                        let splited_name_part1 = splited_name[1].split(".");
                        e.setAttribute("data-name", e.getAttribute("name").replace(
                            `${splited_name[1]}`, splited_name[1].replace(
                                `${splited_name_part1[0]}`, index)));
                        e.setAttribute("name", e.getAttribute("name").replace(
                            `${splited_name[1]}`, splited_name[1].replace(
                                `${splited_name_part1[0]}`, index)));
                    } else if (id == "tourHotelRoom") {
                        let splited_name_part1 = splited_name[1].split(".");
                        e.setAttribute("data-name", e.getAttribute("name").replace(
                            `${splited_name[1]}`, splited_name[1].replace(
                                `${splited_name_part1[0]}`, parentIndex)));
                        e.setAttribute("name", e.getAttribute("name").replace(
                            `${splited_name[1]}`, splited_name[1].replace(
                                `${splited_name_part1[0]}`, parentIndex)));


                        let splited_name_part2 = splited_name[2].split(".");
                        e.setAttribute("data-name", e.getAttribute("name").replace(
                            `${splited_name[2]}`, splited_name[2].replace(
                                `${splited_name_part2[0]}`, index)));
                        e.setAttribute("name", e.getAttribute("name").replace(
                            `${splited_name[2]}`, splited_name[2].replace(
                                `${splited_name_part2[0]}`, index)));
                    }
                    else {
                        let splited_name_part1 = splited_name[2].split(".");
                        e.setAttribute("data-name", e.getAttribute("name").replace(
                            `${splited_name[2]}`, splited_name[2].replace(
                                `${splited_name_part1[0]}`, index)));
                        e.setAttribute("name", e.getAttribute("name").replace(
                            `${splited_name[2]}`, splited_name[2].replace(
                                `${splited_name_part1[0]}`, index)));
                    }

                } else {


                    let splited_name_part1 = splited_name[1].split(".");
                    e.setAttribute("data-name", e.getAttribute("name").replace(
                        `${splited_name_part1[0]}`, index));
                    e.setAttribute("name", e.getAttribute("name").replace(
                        `${splited_name_part1[0]}`, index));
                }
                if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data") && !e.classList.contains("re-filled")) {
                    e.value = "";
                }
            }
        }
    } catch (err) {
        console.error('setInputIndexName=' + err.lineNumber + ',' + err.message);
    }


}
//  set index(finance)
const setInputIndexCost = (element, index, type, i, loop_len_service, loop_len_transfer) => {
    element.querySelectorAll("input").forEach(e => {
        if (e.getAttribute("readonly") !== 'true' || e.getAttribute("data-name") !== null) {
            if (e.getAttribute("name") !== null) {
                if (e.getAttribute("name").length > 0) {
                    let splited_name = e.getAttribute("name").split("__");
                    if (splited_name.length > 2) {
                        let splited_name_part1 = splited_name[2].split(".");
                        e.setAttribute("name", e.getAttribute("name").replace(
                            `${splited_name[2]}`, splited_name[2].replace(
                                `${splited_name_part1[0]}`, index)));
                    } else {
                        let splited_name_part1 = splited_name[1].split(".");

                        e.setAttribute("name", e.getAttribute("name").replace(
                            `${splited_name_part1[0]}`, index));
                        if (type == 'service') {
                            if (loop_len_service !== 0) {
                                // for(var i=0; i< loop_len_service; i++){
                                e.setAttribute("name", e.getAttribute("name").replace(
                                    `${splited_name_part1[3]}`, `${type}__${i}`));
                                //}

                            }
                        } else if (type == 'visa') {
                            e.setAttribute("name", e.getAttribute("name").replace(
                                `${splited_name_part1[3]}`, `${type}__${i}`));
                        } else {
                            e.setAttribute("name", e.getAttribute("name").replace(
                                `${splited_name_part1[3]}`, type));
                        }

                    }
                    if (e.type !== 'hidden') {
                        if (!e.classList.contains("commission")) {
                            e.value = "";
                        }

                    }
                }

            }
        }

    });
}

//  add section
const addChildSection = (element, className, id) => {
    try {
        const classNameSplitted = className.split(" ");
        const appendedElement = element.closest("." + classNameSplitted[0]).innerHTML;

        const parentContainer = element.closest(".data-parent-container");
        const parentHotel = element.closest(".data-parent-hotel");
        const elementsCount = parentContainer.getElementsByClassName(classNameSplitted[0]).length;

        if ((id === "hotel-product") && elementsCount >= 4) {
            return;
        }

        if (id === "tourHotelRoom-product") {
            const hotelElement = element.closest(".hotel");
            if (hotelElement.getAttribute("data-index") > 4) {
                const totalFieldsets = parentHotel.querySelectorAll(".hotel")[0]
                    .querySelector(".data-parent-container").querySelectorAll("fieldset").length;

                if (elementsCount >= totalFieldsets) {
                    return;
                }
            } else {
                if (elementsCount >= 4) {
                    return;
                }
            }
        }


        if ((id === "hotel-product" || id === "tourHotelRoom-product") && element.closest(".data-parent-container").getElementsByClassName(`${classNameSplitted[0]}`).length >= 4) {
            return;
        }
        if (id === "tourHotelRoom-product") {
            if (element.closest(".hotel").getAttribute("data-index") > 4) {
                if (element.closest(".data-parent-container").getElementsByClassName(`${classNameSplitted[0]}`).length > element.closest(".data-parent-hotel").querySelectorAll(".hotel")[0].querySelector(".data-parent-container").querySelectorAll("fieldset").length) {
                    return;
                }
            }
        }

        if (element.closest(".data-parent-container").getElementsByClassName(`${classNameSplitted[0]}`).length < 9) {
            const child = document.createElement("fieldset");
            child.className = className;
            child.innerHTML = appendedElement;
            child.querySelector(".first-legend").classList.remove("add");
            child.querySelector(".first-legend").classList.add("remove");
            child.querySelector(".first-legend").setAttribute(`onclick`,
                `removeChildSection(this, "${className}")`);
            child.querySelector(".first-legend").innerHTML =
                `<svg width = "10" height = "10" viewBox = "0 0 12 12" fill = "none" xmlns = "http://www.w3.org/2000/svg"> <path data-sys-minus-icon="" d="M2.04028 0.0603034L0.0603845 2.0402L4.02018 6L0.0603845 9.9598L2.04028 11.9397L6.00008 7.9799L9.95988 11.9397L11.9398 9.9598L7.97998 6L11.9398 2.0402L9.95988 0.0603037L6.00008 4.0201L2.04028 0.0603034Z" fill="#B40020"></path></svg > `;
            child.querySelectorAll(".is-required").forEach(e => {
                e.classList.remove("invalid-data")
                e.classList.remove("notChecked-validate")
            });



            if (child.querySelectorAll(".visa-info-container")[0]) {
                if (!child.querySelectorAll(".visa-info-container")[0].classList.contains("unvisible")) {
                    child.querySelectorAll(".upload-item").forEach(e => {
                        if (e.dataset.index > 0) {
                            e.remove();
                        }

                        child.querySelectorAll(".visa-info-container")[4].querySelector(".data-input").style.borderColor = "#d7d7fb"
                    })
                }
            }
            if (child.querySelector(".upload-response")) {

                child.querySelector(".upload-response").innerHTML = "";
                child.querySelector("#output").setAttribute("src", "");
                if (!child.querySelector("#output").classList.contains("unvisible")) {
                    child.querySelector("#output").classList.add("unvisible");
                }
            }
            if (child.querySelector(".exit-time-container")) {
                child.querySelector(".exit-time-container").innerHTML = "";
                child.querySelector(".arrival-time-container").innerHTML = "";
                let temp_exit =
                    `<div id = "newTimepicker"> <basis core="component.bc.timepicker" run="atclient" options="timepickerSetting" triggers="db.rerun"></basis></div > `
                let temp_arrival =
                    `<div id = "newTimepicker"> <basis core="component.bc.timepicker" run="atclient" options="timepickerSetting" triggers="db.rerun"></basis></div > `
                const tempHtml_exit = $bc.util.toHTMLElement(temp_exit);
                const tempHtml_arrival = $bc.util.toHTMLElement(temp_arrival);
                child.querySelector(".exit-time-container").appendChild(tempHtml_exit);
                child.querySelector(".arrival-time-container").appendChild(tempHtml_arrival);
                if (child.querySelectorAll(".date-picker-content")[0]) {
                    child.querySelectorAll(".date-picker-content").forEach(e => {
                        e.innerHTML = "";
                        let temp_datePicker = `<div id = "newDatepicker"> <basis core="component.calendar.datepicker" name="datepicker" run="atclient" options="datepickerSetting" triggers="db.rerun"></basis></div > `
                        const tempHtml_datePicker = $bc.util.toHTMLElement(temp_datePicker);
                        e.appendChild(tempHtml_datePicker);

                    })
                    element.closest(".data-parent-container").appendChild(child);
                    $bc.new().addFragment("#newDatepicker").setOptions(host).run();
                }
                element.closest(".data-parent-container").appendChild(child);
                $bc.new().addFragment("#newTimepicker").setOptions(host).run();


            } else if (child.querySelectorAll(".date-picker-content")[0]) {
                child.querySelectorAll(".date-picker-content").forEach(e => {
                    e.innerHTML = "";
                    let temp_datePicker = `<div id = "newDatepicker"> <basis core="component.calendar.datepicker" name="datepicker" run="atclient" options="datepickerSetting" triggers="db.rerun"></basis></div > `
                    const tempHtml_datePicker = $bc.util.toHTMLElement(temp_datePicker);
                    e.appendChild(tempHtml_datePicker);

                })
                element.closest(".data-parent-container").appendChild(child);
                $bc.new().addFragment("#newDatepicker").setOptions(host).run();
            } else {
                element.closest(".data-parent-container").appendChild(child);
            }

            var index = element.closest(".data-parent-container").getElementsByClassName(
                `${classNameSplitted[0]}`).length;
            if (id == "tourHotel-product") {
                index = element.closest(".data-parent-container").getElementsByClassName(
                    `${classNameSplitted[0]}`).length + 3;
                child.querySelector(".data-parent-container").querySelectorAll("fieldset").forEach(e => {
                    if (e.dataset.index == 1) {
                        e.setAttribute("id", e.getAttribute("id").replace("4", index))
                    } else {
                        e.remove();
                    }
                })


            } else if (id == "service-product") {
                index = element.closest(".data-parent-container").getElementsByClassName(
                    `${classNameSplitted[0]}`).length + 1
            } else if (id == "hotelService-product") {
                index = element.closest(".data-parent-container").getElementsByClassName(
                    `${classNameSplitted[0]}`).length + 2
            } else if (id == "tourService-product") {
                index = element.closest(".data-parent-container").getElementsByClassName(
                    `${classNameSplitted[0]}`).length + 13
            } else if (id == "tourVisa-product") {
                index = element.closest(".data-parent-container").getElementsByClassName(
                    `${classNameSplitted[0]}`).length + 20
            }
            if (element.closest(".data-parent-container").dataset.removedIndex) {
                if (element.closest(".data-parent-container").dataset.removedIndex.length > 0) {
                    let new_index = element.closest(".data-parent-container").dataset.removedIndex
                        .split(",");
                    index = new_index[0];
                    element.closest(".data-parent-container").dataset.removedIndex = element.closest(
                        ".data-parent-container").dataset.removedIndex.split(",").slice(1).join(",");
                }
            }
            child.dataset.index = index;
            if (id == "tourHotelRoom-product") {
                child.setAttribute("id", `${child.closest(".hotel").dataset.index}-${index}-${id}`)
            } else {
                child.setAttribute("id", `${index}-${id}`)
            }

            setInputIndex(child, index, id);
            if (id == "tourHotel-product") {
                setLegendText(element.closest(".data-parent-container"), 'hotel');
            } else {
                setLegendText(element.closest(".data-parent-container"));
            }

        }
    } catch (err) {
        console.error('addChildSection=' + err.lineNumber + ',' + err.message);
    }
}
//  remove section
const removeChildSection = (element, className) => {
    try {
        if (document.querySelectorAll(".data-parent-isRemoved")[0]) {
            document.querySelectorAll(".data-parent-isRemoved").forEach(e => {
                e.classList.remove("data-parent-isRemoved")
            })
        };
        let removed_index = element.closest(".data-parent-container").dataset.removedIndex;
        let className_splited = className.split(" ");
        removed_index += element.closest(`.${className_splited[0]}`).dataset.index + ',';
        element.closest(".data-parent-container").dataset.removedIndex = removed_index;
        element.closest(".data-parent-container").classList.add("data-parent-isRemoved");
        element.closest(`.${className_splited[0]}`).remove();
        setLegendText(document.querySelector(".data-parent-isRemoved"));


    } catch (err) {
        console.error('removeChildSection=' + err.lineNumber + ',' + err.message);
    }
}

//  set fildset legend
const setLegendText = (element, id) => {
    for (var i = 1; i <= element.getElementsByClassName("fieldset-body-container").length; i++) {
        switch (i) {
            case 1:
                index_fa = "اول";
                break;
            case 2:
                index_fa = "دوم";
                break;
            case 3:
                index_fa = "سوم";
                break;
            case 4:
                index_fa = "چهارم";
                break;
            case 5:
                index_fa = "پنجم";
                break;
            case 6:
                index_fa = "ششم";
                break;
            case 7:
                index_fa = "هفتم";
                break;
            case 8:
                index_fa = "هشتم";
                break;
            case 9:
                index_fa = "نهم";
                break;
        };
        if (!id) {
            if (element.getElementsByClassName("fieldset-body-container")[i - 1].querySelector(".legend-text").querySelector(".index")) {
                element.getElementsByClassName("fieldset-body-container")[i - 1].querySelector(".legend-text").querySelector(".index").innerHTML = index_fa;
            }
            if (element.getElementsByClassName("fieldset-body-container")[i - 1].querySelector(".roomname")) {
                element.getElementsByClassName("fieldset-body-container")[i - 1].querySelector(".roomid").value = i;
            }
        }


    }
}
//  format date
const formatDate = (element) => {
    try {
        if (element.indexOf("/") > -1) {
            const parts = element.split('/');
            const year = parts[0];
            const month = parts[1].padStart(2, '0');
            const day = parts[2].padStart(2, '0');
            return `${year}-${month}-${day}`;
        } else {
            return element
        }
    } catch (e) {
        return "";
    }
}
//  seprator number
const seprator = (element) => {

    let inputValue = element.value.replace(/[^0-9]/g, '');
    let decimalCount = inputValue.split('.').length - 1;
    if (decimalCount > 1) {
        inputValue = inputValue.slice(0, -1);
    }


    let parts = inputValue.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    let formattedValue = parts.join('.');
    element.value = formattedValue;
}
//  show more
const showIconDetail = (element) => {
    element.closest("td").querySelector(".iconsDetail").classList.toggle("unvisible");
}
//  back to step
const backToList = (element, show, hide) => {
    document.querySelector(".form-body-content.summary").classList.add("unvisible");
    document.querySelector(`.step-content.summary`).classList.remove("active-step");
    document.querySelector(`.form-body-content.${hide}`).classList.remove("unvisible");
    document.querySelector(".data-body-btn.cancel").dataset.step = hide;
    document.querySelector(".data-body-btn.next").dataset.stepHide = hide;
    document.querySelector(".data-body-btn.next").dataset.stepShow = show;
    document.querySelector(`.step-content.${hide}`).classList.add("active-step");
    if (hide == "buyer") {
        document.querySelector(".data-body-btn.prev").classList.remove("not-ative");
        document.querySelector(".data-body-btn.prev").setAttribute("onclick",
            "prevStep(this)");

    }
}
//  submit form
const formSubmit = (event, element) => {
    element.querySelectorAll(".is-separated").forEach(e => {
        e.value = e.value.replace(/,/g, '');
    });
    element.querySelectorAll(".hotelname").forEach(e => {
        e.value = e.value.replace(/&/g, "&amp;");
    });
    element.querySelectorAll(".cabin_bar, .checked_bar").forEach(e => {
        if (e.name && e.name.trim() !== "") {
            const nextElement = e.nextElementSibling;
            if (nextElement && nextElement.value) {
                e.value = `${e.value} ${nextElement.value}`;
            }
        }
    });

    element.querySelector("button[type=submit]").classList.add("button--loading");
    element.querySelector("button[type=submit]").setAttribute("type", "button");


}
//  remove invalid style
const checkInvalidStyle = (element) => {
    if (element.classList.contains("invalid-data")) {
        element.classList.remove("invalid-data")
    }
}
//  check double values
const checkSiblings = (element) => {
    try {
        if (document.querySelector(".form-body-content.passenger").querySelector(
            ".siblings-validate")) {
            document.querySelector(".form-body-content.passenger").querySelector(".siblings-validate")
                .remove();
        }
        const currentValue = element.value;
        if (currentValue === "-") {
            return;
        }
        const siblings = element.parentElement.parentElement.parentElement.parentElement.parentElement.parentElement.parentElement.querySelectorAll('.ticketno');
        siblings.forEach(function (sibling) {
            if (sibling !== element) {
                if (sibling.value === currentValue && currentValue !== "") {
                    element.classList.add('notChecked-validate')
                    document.querySelector(".form-body-content.passenger").querySelector(
                        ".data-parent-container").insertAdjacentHTML('beforebegin',
                            `<div class="validate-alert siblings-validate">* مقدار Ticket number وارد شده تکراری است  .</div > `
                        )
                    document.querySelector(".form-body-content.passenger").querySelector(".data-parent-container").previousElementSibling.scrollIntoView({ behavior: "smooth", block: "center" });


                } else {
                    element.classList.remove("notChecked-validate");
                }
            }
        });
    } catch (err) {
        console.error('checkSiblings=' + err.lineNumber + ',' + err.message);
    }

}
//  product type
const selectProductType = (element, id) => {
    try {
        if (document.querySelector(".selected-product")) {
            document.querySelector(".selected-product").classList.add('unvisible');
            document.querySelector(".selected-product").querySelectorAll("input").forEach(e => {
                if (e.getAttribute("data-name")) {
                    e.setAttribute("name", "")
                }
            });
            document.querySelector(".selected-product").classList.remove('selected-product');
        }

        if (element.querySelector("input[type=radio]").checked) {
            document.getElementById(`${id}`).classList.remove('unvisible');
            document.getElementById(`${id}`).querySelectorAll("input").forEach(e => {
                if (!e.closest(".chooseable")) {
                    if (e.getAttribute("data-name")) {
                        e.setAttribute("name", e.getAttribute("data-name"))
                    }
                }

            });
            document.getElementById(`${id}`).classList.add('selected-product');
        }
        if (document.querySelector(".form-body-content.product").querySelector(".validate-alert")) {
            document.querySelector(".form-body-content.product").querySelector(".validate-alert").remove();
        };
        document.querySelector(".form-body-content.product").querySelectorAll(
            "input").forEach(e => {
                if (e.classList.contains("invalid-data")) {
                    e.classList.remove("invalid-data");
                }
            })
    } catch (err) {
        console.error('selectProductType=' + err.lineNumber + ',' + err.message);
    }

}
//  extra product
const selectExtraProduct = (element, id, type) => {
    try {
        element.closest(".product-container").querySelector(`.${type}`).querySelectorAll("input").forEach(e => {
            if (e.classList.contains("invalid-data")) {
                e.classList.remove("invalid-data")
            }

        });
        if (id == 1) {
            element.closest(".product-container").querySelector(`.${type}`).classList.remove('unvisible');
            element.closest(".product-container").querySelector(`.${type}`).querySelectorAll("input").forEach(e => {
                if (e.getAttribute("data-name")) {
                    e.setAttribute("name", e.getAttribute("data-name"));
                }
                if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                    e.classList.add("is-required");
                }

            });
            if (element.closest(".product-container").querySelector(`.${type}`).querySelector(".check-date-picker")) {
                element.closest(".product-container").querySelector(`.${type}`).querySelector(".check-date-picker").classList.add("date-picker-content")
            }

        } else {
            element.closest(".product-container").querySelector(`.${type}`).classList.add('unvisible');
            element.closest(".product-container").querySelector(`.${type}`).querySelectorAll("input").forEach(e => {
                if (e.getAttribute("data-name")) {
                    e.setAttribute("name", "");
                }
                if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                    e.classList.remove("is-required");
                }

            });
            if (element.closest(".product-container").querySelector(`.${type}`).querySelector(".check-date-picker")) {
                element.closest(".product-container").querySelector(`.${type}`).querySelector(".check-date-picker").classList.remove("date-picker-content")
            }
        }
    }
    catch (err) {
        console.error('selectExtraProduct=' + err.lineNumber + ',' + err.message);
    }

}
//  auto search(hotel)
const autoCompleteHotelSearch = (event, element, city = null, delay =
    300) => {
    try {
        let timeoutId;
        const later = function () {
            timeoutId = null;
            element.closest(".data-answer-container").querySelector(".data-id").value = "";
            if (city == null) {
                const city_name_element = element.closest("fieldset").querySelector('.startCity');
                const city_element = element.closest("fieldset").querySelector('.startCityId');
                if (city_element) {
                    city = city_element.value;
                }
                if (city !== null && city == '') {
                    city_name_element.style = 'border-color: var(--light-red);'
                } else {
                    city_name_element.style = 'border-color: #d7d7fb;'
                }
            }

            if (typeof element.value === 'string' && element.value.length >= 3 && city !== null && city !== '') {
                document.querySelectorAll(".OnRendered-content").forEach(e => e.classList
                    .remove("OnRendered-content"));
                element.closest(".data-answer-container").querySelector(".data-loading")
                    .classList.remove("unvisible");
                element.closest(".data-answer-container").querySelector(".drop-item")
                    .innerHTML = "";
                element.closest(".data-answer-container").classList.add("OnRendered-content");
                $bc.setSource("db.hotelSearch", [{
                    "term": element.value,
                    "city": city,
                    "run": true
                },]);
            }
        };
        clearTimeout(timeoutId);
        timeoutId = setTimeout(later, delay);
    } catch (err) {
        console.error('autoCompleteHotelSearch=' + err.lineNumber + ',' + err.message);
    }

}
//  render broker(loaded)
const OnRenderedLoadBrokerList = (element) => {
    try {
        if (document.querySelector(".broker-list-container-active")) {
            document.querySelector(".broker-list-container-active").classList.remove("broker-list-container-active");
        }
        if (element.dataset.load == 0) {
            element.closest(".data-body-container").querySelector(".data-loading").classList.remove("unvisible");
            $bc.setSource("cms.broker", true);
            document.querySelectorAll(".broker").forEach(e => {
                e.dataset.load = 1;
            })
            element.closest(".broker-list-container").classList.add("broker-list-container-active");

        } else {
            element.closest(".data-body-container").querySelector(".drop-item")
                .classList
                .add("drop-item-toggle");
        }
    } catch (err) {
        console.error('OnRenderedLoadBrokerList=' + err.lineNumber + ',' + err.message);
    }
}
//  render broker
const OnRenderedBrokerList = () => {
    try {
        if (document.querySelector(".selected-product").classList.contains("product-tour")) {
            const htmlBroker = document.getElementById("4-tourHotel-product").querySelector(".broker-list").innerHTML;
            if (document.querySelector(".broker-list-container-active").closest(".hotel")) {
                document.querySelectorAll(".hotel").forEach(e => {
                    if (e.getAttribute("id") !== '4-tourHotel-product') {
                        if (!e.querySelector(".broker-list-container").querySelector(".drop-item")) {
                            e.querySelector(".broker-list-container").querySelector(".data-answer-container").insertAdjacentHTML('beforeend', `<ul class="drop-item broker-list">${htmlBroker}</ul>`);

                        }

                    }
                })
            }
        }




        document.querySelector(".broker-list-container-active").querySelector(".data-loading").classList.add("unvisible");
        document.querySelector(".broker-list-container-active").querySelector(".drop-item")
            .classList
            .add("drop-item-toggle");

    } catch (err) {
        console.error('OnRenderedBrokerList=' + err.lineNumber + ',' + err.message);
    }
}
//  upload doc
const uploadDocument = (element) => {
    const file = element.files[0];
    if (file) {
        let reader = new FileReader();
        reader.onload = function (event) {
            element.closest("fieldset").querySelector("#output").setAttribute('src', event.target.result);
            element.closest("fieldset").querySelector("#output").classList.remove("unvisible")
        }
        reader.readAsDataURL(file);
        let formUrl;
        if (element.closest(".visa-info-items")) {
            formUrl = "/Client_Upload_Action.bc"
        } else {
            formUrl = "/contract/uploadDoc";
        }
        if (document.querySelector(".upload-container").getAttribute("data-version") == '4') {
            formUrl = `${formUrl}?rkey=${document.querySelector(".upload-container").getAttribute("data-rkey")}&uploadcookie=customerupload&permitid=${element.closest("fieldset").querySelector(".permitid").value}&ip=${document.querySelector(".upload-container").getAttribute("data-ip")}`;
        }
        const formData = new FormData();
        formData.append('file', element.closest("fieldset").querySelectorAll('#file')[0].files[0]);
        formData.append('formid', element.closest("fieldset").querySelector('.formid').value);
        formData.append('permitid', element.closest("fieldset").querySelector('.permitid').value);
        formData.append('userid', document.querySelector("input[name=userid]").value);
        formData.append('index-doc', element.closest("fieldset").dataset.index);
        formData.append('docId', element.closest("fieldset").querySelector('.docId').value);
        formData.append('index-passenger', element.closest(".fieldset-body-container").dataset.index);
        fetch(`${formUrl}`, {
            method: "POST",
            body: formData
        }).then(response => response.text()).then(text => {
            element.closest("fieldset").querySelector(".upload-response").innerHTML = text;
            element.closest("fieldset").style.borderColor = '#2db742';
        }).catch(error => console.error(error))




    }


}
//  service type
const selectService = (element, type) => {
    try {

        if (element.closest(".product-service")) {
            const serviceElement = element.closest(".product-service");
            const serviceCheckbox = serviceElement.querySelector(".has-service").querySelector("input");
            const transferCheckbox = serviceElement.querySelector(".has-transfer").querySelector("input");
            const factortypeInput = serviceElement.querySelector(".factortype");

            if (type === 'service' || type === 'transfer') {
                if (serviceCheckbox.checked) {
                    factortypeInput.value = 12;
                } else if (transferCheckbox.checked) {
                    factortypeInput.value = 14;
                }
            }
        }
        if (element.querySelector("input").checked) {
            element.closest(".product-container").querySelector(`.${type}`).classList.remove('unvisible');
            if (type == 'service') {
                if (element.closest(".product-service")) {
                    element.closest(".product-service").querySelector(".factortype").value = 12;
                }
                if (element.closest(".product-hotel")) {
                    element.closest(".service-transfer").querySelector(".service").querySelector(".startCity").value = element.closest(".product-hotel").querySelector(".hotel").querySelector(".startCity").value;
                    element.closest(".service-transfer").querySelector(".service").querySelector(".startCityId").value = element.closest(".product-hotel").querySelector(".hotel").querySelector(".startCityId").value;
                }
                if (element.closest(".product-tour")) {
                    if (element.closest(".product-tour").querySelector(".data-parent-hotel").querySelectorAll(".hotel").length == 1) {
                        element.closest(".service-transfer").querySelector(".service").querySelector(".startCity").value = element.closest(".product-tour").querySelector(".hotel").querySelector(".startCity").value;
                        element.closest(".service-transfer").querySelector(".service").querySelector(".startCityId").value = element.closest(".product-tour").querySelector(".hotel").querySelector(".startCityId").value;
                    }
                }
                element.closest(".product-container").querySelector(`.${type}`).querySelectorAll("input").forEach(e => {
                    if (e.getAttribute("data-name")) {
                        e.setAttribute("name", e.getAttribute("data-name"));
                    }
                    if (!e.closest(".data-timepicker-content")) {
                        if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                            e.classList.add("is-required");
                        }
                    } else {
                        e.closest(".data-timepicker-content").querySelector("input").value = "-"
                    }



                });
                element.closest(".product-container").querySelector(`.${type}`).querySelectorAll(".check-date-picker").forEach(e => {
                    e.classList.add("date-picker-content")

                })
                element.closest(".product-container").querySelector(`.${type}`).querySelectorAll(".check-time-picker").forEach(e => {
                    e.classList.add("data-timepicker-container")
                })
            }
            if (type == 'transfer') {
                if (element.closest(".product-tour")) {
                    element.closest(".product-tour").querySelector(".transfer-departure-container").querySelector(".departure_airline").value = element.closest(".product-tour").querySelector(".departure").querySelector(".data-parent-container").querySelectorAll("fieldset")[0].querySelector(".airline").value;
                    element.closest(".product-tour").querySelector(".transfer-departure-container").querySelector(".departure_airlineId").value = element.closest(".product-tour").querySelector(".departure").querySelector(".data-parent-container").querySelectorAll("fieldset")[0].querySelector(".airlineId").value;
                    element.closest(".product-tour").querySelector(".transfer-departure-container").querySelector(".departure_routecode").value = element.closest(".product-tour").querySelector(".departure").querySelector(".data-parent-container").querySelectorAll("fieldset")[0].querySelector(".flightNumber").value;
                    element.closest(".product-tour").querySelector(".transfer-departure-container").querySelector(".departure_arrival_time").closest(".data-body-container").querySelector(".arrival-time-container").querySelector("input").value = element.closest(".product-tour").querySelector(".departure").querySelector(".exit_time").closest(".data-body-container").querySelector(".exit-time-container").querySelector("input").value;
                    element.closest(".product-tour").querySelector(".transfer-return-container").querySelector(".return_airline").value = element.closest(".product-tour").querySelector(".destination").querySelector(".data-parent-container").querySelectorAll("fieldset")[0].querySelector(".airline").value;
                    element.closest(".product-tour").querySelector(".transfer-return-container").querySelector(".return_airlineId").value = element.closest(".product-tour").querySelector(".destination").querySelector(".data-parent-container").querySelectorAll("fieldset")[0].querySelector(".airlineId").value;
                    element.closest(".product-tour").querySelector(".transfer-return-container").querySelector(".return_routecode").value = element.closest(".product-tour").querySelector(".destination").querySelector(".data-parent-container").querySelectorAll("fieldset")[0].querySelector(".flightNumber").value;
                    element.closest(".product-tour").querySelector(".transfer-return-container").querySelector(".return_arrival_time").closest(".data-body-container").querySelector(".arrival-time-container").querySelector("input").value = element.closest(".product-tour").querySelector(".destination").querySelector(".exit_time").closest(".data-body-container").querySelector(".exit-time-container").querySelector("input").value;
                    element.closest(".product-tour").querySelector(".transfer-data-container").querySelector(".startAirport").value = element.closest(".product-tour").querySelector(".departure").querySelector(".data-parent-container").querySelectorAll("fieldset")[0].querySelector(".endAirport").value;
                    element.closest(".product-tour").querySelector(".transfer-data-container").querySelector(".startAirportId").value = element.closest(".product-tour").querySelector(".departure").querySelector(".data-parent-container").querySelectorAll("fieldset")[0].querySelector(".endAirportId").value;
                }
            }

        } else {

            element.closest(".product-container").querySelector(`.${type}`).classList.add('unvisible');
            element.closest(".product-container").querySelector(`.${type}`).querySelectorAll("input").forEach(e => {
                if (e.getAttribute("data-name")) {
                    e.setAttribute("name", "");
                }
                if (e.classList.contains("invalid-data")) {
                    e.classList.remove("invalid-data");
                }
                if (!e.closest(".data-timepicker-content")) {
                    if (!e.classList.contains("check-empty") && !e.classList.contains("hidden-data")) {
                        e.classList.remove("is-required");
                    }
                } else {
                    e.closest(".data-timepicker-content").querySelector("input").value = "-"
                }


            });
            element.closest(".product-container").querySelector(`.${type}`).querySelectorAll(".check-date-picker").forEach(e => {
                e.classList.remove("date-picker-content")
            })
            element.closest(".product-container").querySelector(`.${type}`).querySelectorAll(".check-time-picker").forEach(e => {
                e.classList.remove("data-timepicker-container")
            })
        }




    } catch (err) {
        console.error('selectService=' + err.lineNumber + ',' + err.message);
    }

}
//  doc type
const selectDocToUpload = (element) => {
    const appended_element = element.closest("fieldset").querySelector(".visa-info-items").querySelectorAll(".upload-item")[0].innerHTML;
    if (element.checked) {
        const child = document.createElement("fieldset");
        child.className = "p-relative dir-rtl upload-item";
        child.innerHTML = appended_element;
        child.dataset.index = element.value;
        child.querySelector(".docId").value = element.value;
        child.querySelector(".legend-text").innerText = element.closest("li").innerText;
        element.closest("fieldset").querySelector(".visa-info-items").appendChild(child);
        element.closest(".fieldset-data-container").insertAdjacentHTML('beforebegin', `<input type ="hidden" class="docName" value ="${element.closest("li").innerText}" id ="docName-${element.value}" name = "_root.contract.passengerinfo__${element.closest(".fieldset-body-container").dataset.index}.passengerinfo.document__${element.value}.name" />`);

    } else {
        const fieldset = element.closest("fieldset");
        const uploadItem = fieldset.querySelector(`.upload-item[data-index='${element.value}']`);
        if (uploadItem) {
            uploadItem.remove();
        }
        element.closest(".fieldset-body-container").querySelector(`#docName-${element.value}`).remove()
    }

}
function preventEnterSubmit(event) {
    if (event.key === "Enter") {
        event.preventDefault();
    }
}
const selectRoomNumber = (element) => {
    try {
        const ulElement = element.closest('ul');
        const listItem = element.closest('li');
        const dataId = listItem.getAttribute('data-id');

        let selectedRoomIds = JSON.parse(ulElement.getAttribute('data-selected-ids'));

        if (element.checked) {
            if (!selectedRoomIds.includes(dataId)) {
                selectedRoomIds.push(dataId);
            }
        } else {
            const index = selectedRoomIds.indexOf(dataId);
            if (index > -1) {
                selectedRoomIds.splice(index, 1);
            }
        }
        ulElement.setAttribute('data-selected-ids', JSON.stringify(selectedRoomIds));
        const hiddenInput = element.closest(".data-body-container").querySelector('input.roomid');
        hiddenInput.value = JSON.stringify(selectedRoomIds);
    } catch (err) {
        console.error('selectRoomNumber=' + err.lineNumber + ',' + err.message);
    }
};

// Function to get URL parameters
function getUrlParameter(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}
// Get the value of "s" from the URL
const stepId = getUrlParameter("s");
if (stepId) {
    const steps = document.querySelectorAll(".step-content");
    const formContent = document.querySelectorAll(".form-body-content");
    steps.forEach(step => {
        if (step.getAttribute("data-step") === stepId) {
            step.classList.add("active-step");
        } else {
            step.classList.remove("active-step");
        }
    });
    formContent.forEach(step => {
        if (step.getAttribute("data-step") === stepId) {
            step.classList.remove("unvisible");
        } else {
            if (!step.classList.contains("unvisible")) {
                step.classList.add("unvisible");
            }

        }
    });
}

