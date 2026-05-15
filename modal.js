
class Modal {
            constructor(modalId, openBtnId, closeBtnId, guardarBtn, email, menuModalId) { //parametros
                this.modal = document.getElementById(modalId);
                this.openBtn = document.getElementById(openBtnId);
                this.closeBtn = document.getElementById(closeBtnId);
                this.guardarBtn = document.getElementById(guardarBtn);
                this.email = document.getElementById(email);
                this.menuModal = document.getElementById(menuModalId);

                this.initEvents();
            }

            initEvents() { //inicia la llamada de los eventos - lo que pasa al pulsar los botones

                this.openBtn.addEventListener("click", () => this.open());

                this.closeBtn.addEventListener("click", () => this.close());

                this.guardarBtn.addEventListener("click", () => this.guardar());
            }
            open() {
                this.modal.classList.remove("hidden"); //metodo open
            }
            close() {
                this.modal.classList.add("hidden"); // lo oculta / quita la clase
            }

            guardar() {
                console.log("Email enviado: " + this.email.value);
                this.close();
            }
        }
export function iniciarModal() {
    new Modal("modal", "openBtn", "closeBtn", "guardarBtn", "email", "menuModalId");
}
