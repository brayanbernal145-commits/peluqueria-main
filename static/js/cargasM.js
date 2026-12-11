document.addEventListener("DOMContentLoaded", () => {
    const btnCarga = document.getElementById("btnCargaMasiva");
    const inputFile = document.getElementById("inputExcelInsumos");

    if (!btnCarga || !inputFile) return;

    const textoOriginal = btnCarga.innerHTML;

    const restaurarBoton = () => {
        btnCarga.disabled = false;
        btnCarga.innerHTML = textoOriginal;
    };

    btnCarga.addEventListener("click", () => {
        inputFile.value = "";
        inputFile.click();
    });

    inputFile.addEventListener("change", async () => {
        const file = inputFile.files[0];
        if (!file) return;

        const url = btnCarga.dataset.url;
        if (!url) {
            alert("No se encontró la URL de carga masiva en el botón.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        btnCarga.disabled = true;
        btnCarga.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Subiendo...';

        try {
            const response = await fetch(url, {
                method: "POST",
                body: formData,
                credentials: "same-origin"
            });

            if (response.redirected) {
                window.location.href = response.url;
                return;
            }

            if (!response.ok) {
                throw new Error(`Error del servidor (${response.status})`);
            }

            window.location.reload();
        } catch (error) {
            alert("Ocurrió un error al enviar el archivo: " + error.message);
            restaurarBoton();
        }
    });
});

