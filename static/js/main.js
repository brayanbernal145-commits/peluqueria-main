document.addEventListener("DOMContentLoaded", () => {
    const inputPass = document.getElementById("contrasenia");
    const reqLongitud = document.getElementById("req-longitud");
    const reqNumeros = document.getElementById("req-numeros");
    const reqEspecial = document.getElementById("req-especial");

    const formLogin = document.getElementById("formLogin");
const passLogin = document.getElementById("contraseniaLogin");
const docLogin = document.getElementById("numDocumentoLogin");
const btnLogin = document.getElementById("btnIniciarSesion");
const contadorLogin = document.getElementById("contadorBloqueoLogin");

if (formLogin) {
    let segundosRestantes = Number(formLogin.dataset.segundosBloqueo || 0);

    const actualizarTemporizador = () => {
        if (segundosRestantes > 0) {
            if (docLogin) docLogin.disabled = true;
            if (passLogin) passLogin.disabled = true;
            if (btnLogin) btnLogin.disabled = true;

            if (contadorLogin) {
                const min = Math.floor(segundosRestantes / 60);
                const seg = segundosRestantes % 60;
                contadorLogin.hidden = false;
                contadorLogin.textContent = `Bloqueado por 5 intentos fallidos. Vuelve a intentar en ${min}:${String(seg).padStart(2, "0")}.`;
            }

            segundosRestantes -= 1;
            setTimeout(actualizarTemporizador, 1000);
        } else {
            if (docLogin) docLogin.disabled = false;
            if (passLogin) passLogin.disabled = false;
            if (btnLogin) btnLogin.disabled = false;
            if (contadorLogin) {
                contadorLogin.hidden = true;
                contadorLogin.textContent = "";
            }
        }
    };

    actualizarTemporizador();
}

    if (inputPass) {
        function validarPasswordEnVivo() {
            const val = inputPass.value;
            const cantidadNumeros = (val.match(/\d/g) || []).length;

            const cumpleLongitud = val.length >= 8;
            const cumpleNumeros = cantidadNumeros >= 4;
            const cumpleEspecial = /[^A-Za-z0-9]/.test(val);

            if (reqLongitud) {
                reqLongitud.textContent = `${cumpleLongitud ? "✅" : "❌"} Mínimo 8 caracteres`;
            }
            if (reqNumeros) {
                reqNumeros.textContent = `${cumpleNumeros ? "✅" : "❌"} Al menos 4 números (tienes ${cantidadNumeros})`;
            }
            if (reqEspecial) {
                reqEspecial.textContent = `${cumpleEspecial ? "✅" : "❌"} Al menos 1 carácter especial`;
            }

            const errores = [];
            if (!cumpleLongitud) errores.push("debe tener al menos 8 caracteres");
            if (!cumpleNumeros) errores.push("debe incluir al menos 4 números");
            if (!cumpleEspecial) errores.push("debe incluir al menos 1 carácter especial");

            inputPass.setCustomValidity(
                errores.length ? `La contraseña ${errores.join(", ")}.` : ""
            );
        }

        inputPass.addEventListener("input", validarPasswordEnVivo);
        validarPasswordEnVivo();
    }

    document.querySelectorAll("[data-menu-toggle]").forEach((toggle) => {
        const changeMenu = () => {
            document.getElementById("sidebar")?.classList.toggle("active");
        };
        toggle.addEventListener("click", changeMenu);
        toggle.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                changeMenu();
            }
        });
    });

    document.querySelector("[data-back]")?.addEventListener("click", () => {
        window.location.assign("/");
    });

    const login = document.getElementById("container-login");
    const registration = document.getElementById("container-registro");
    document.querySelector("[data-show-register]")?.addEventListener("click", (event) => {
        event.preventDefault();
        if (login && registration) {
            login.hidden = true;
            registration.hidden = false;
        }
    });
    document.querySelector("[data-show-login]")?.addEventListener("click", (event) => {
        event.preventDefault();
        if (login && registration) {
            login.hidden = false;
            registration.hidden = true;
        }
    });

    const iframe = document.getElementById("frame");
    document.querySelectorAll("[data-dashboard-url]").forEach((button) => {
        button.addEventListener("click", () => {
            if (iframe) {
                iframe.src = button.dataset.dashboardUrl;
            }
            document.querySelectorAll(".menu button").forEach((item) => {
                item.classList.toggle("active", item === button);
            });
        });
    });

    const days = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
    document.getElementById(days[new Date().getDay()])?.classList.add("active");

    document.querySelectorAll(".solo-numeros").forEach((input) => {
        input.addEventListener("input", () => {
            input.value = input.value.replace(/\D/g, "");
        });
    });

    document.querySelectorAll("[data-service-price]").forEach((select) => {
        select.addEventListener("change", () => {
            const priceInput = document.getElementById(select.dataset.servicePrice);
            const selectedOption = select.selectedOptions[0];
            if (priceInput && selectedOption?.dataset.price) {
                priceInput.value = selectedOption.dataset.price;
            }
        });
    });
});