// log out confirm
function logoutConfirm(el, event) {
    $bc.setSource("db.runLogout", true);
}
// set token(log out)
function setDmnTokenForLogout() {
    const thisdmntoken = document.getElementById("dmntoken").value;
    dmntoken = thisdmntoken;
    $bc.setSource("db.logout", {
        value: getCookie("rkey"),
        run: true,
        dmntoken: dmntoken,
    });
}
// remove cookie
function eraseCookie(name) { document.cookie = name + "=; Max-Age=-99999999;path=/"; }
// get cookie
function getCookie(cname) {
    var name = cname + "=";
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}
// processed log out
async function onProcessedLogOut(args) {
    const response = args.response;
    const responseJson = await response.json();
    if (responseJson.errorid == 30) {
        eraseCookie("rkey");
        localStorage.removeItem(`contractFloating_buyer`);
        localStorage.removeItem(`contractFloating_product`);
        localStorage.removeItem(`contractFloating_passenger`);
        window.location = '/';

    }
}
// processed user info
async function onProcessedUserinformation(args) {
    const response = args.response;
    const responseJson = await response.json();
    if (!responseJson.errorMessage) {
        if (responseJson.sources) {
            const properties = responseJson.sources[0].data[0].properties;
            let name, family;
            properties?.forEach((e) => {
                if (e.prpId == 1) {
                    document.querySelectorAll(".default-name").forEach(ie => {
                        ie.textContent = e.answers[0].parts[0].values[0].value;
                        name = e.answers[0].parts[0].values[0].value;
                    })
                    document.querySelector(".namecounter").value = e.answers[0].parts[0].values[0].value
                } else if (e.prpId == 2) {
                    document.querySelectorAll(".default-family").forEach(ie => {
                        ie.textContent = e.answers[0].parts[0].values[0].value;
                        family = e.answers[0].parts[0].values[0].value;
                    })
                    document.querySelector(".familycounter").value = e.answers[0].parts[0].values[0].value
                } else if (e.prpId == 3) {

                    document.querySelector(".emailcounter").value = e.answers[0].parts[0].values[0].value
                }
            });
            document.querySelector(".agencycountername").value = name + ' ' + family
        }
    }
}


