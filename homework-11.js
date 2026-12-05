const modal = document.querySelector(".modal__overlay");
const modalForm = document.querySelector(".modal__container");
const openModalBtn = document.querySelector(".open__modal_btn");
const closeModalBtn = document.querySelector(".modal__close_btn button");
const footSubsForm = document.querySelector(".subscribe__form");

let user;

openModalBtn.addEventListener("click", () => {
    modal.classList.add("show-modal");
});

closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("show-modal");
});

modalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!modalForm.checkValidity()) {
        alert("Введите корректные данные");
        return;
    }

    if (
        modalForm.elements.password.value !==
        modalForm.elements.passwordRepeat.value
    ) {
        alert("Пароли не совпадают");
        return;
    }

    user = {
        firstName: modalForm.elements.firstName.value,
        lastName: modalForm.elements.lastName.value,
        birthDate: modalForm.elements.birthDate.value,
        login: modalForm.elements.login.value,
        password: modalForm.elements.password.value,
        passwordRepeat: modalForm.elements.passwordRepeat.value,
        createdOn: new Date(),
    };

    console.log(user);

    modalForm.reset();
    modal.classList.remove("show-modal");
});

footSubsForm.addEventListener("submit", (event) => {
    event.preventDefault();

    console.log({
        email: footSubsForm.elements.email.value,
    });
});
