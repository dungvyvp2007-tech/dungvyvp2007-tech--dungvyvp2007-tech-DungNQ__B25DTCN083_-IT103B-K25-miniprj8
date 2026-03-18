const form = document.getElementById("contact-form");
const tbody = document.getElementById("contact-tbody");

let contacts = JSON.parse(localStorage.getItem("data")) || [];

function renderContact() {
  tbody.innerHTML = "";

  contacts.forEach((contact, index) => {
    tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${contact.name}</td>
            <td>${contact.phone}</td>
            <td>${contact.email}</td>
            <td>
              <div class="action-buttons">
                <button class="btn-edit" onclick="editContact(${index})">Sửa</button>
                <button class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
              </div>
            </td>
        </tr>`;
  });
}

renderContact();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("contact-name").value.trim();
  const phone = document.getElementById("contact-phone").value.trim();
  const email = document.getElementById("contact-email").value.trim();

  let isExit = contacts.some(
    (contact) => contact.phone === phone || contact.email === email,
  );
  if (isExit) {
    alert("Không được nhập trùng thông tin");

    return;
  }

  const newContact = {
    id: Date.now(),
    name,
    phone,
    email,
  };

  contacts.push(newContact);
  localStorage.setItem("data", JSON.stringify(contacts));

  renderContact();

  form.reset();

  alert("Thêm liên hệ thành công!");
});

function deleteContact(index) {
  if (confirm("Bạn có chắc muốn xóa không?")) {
    contacts.splice(index, 1);

    localStorage.setItem("data", JSON.stringify(contacts));

    renderContact();
  }
}

function editContact(index) {
  const contact = contacts[index];

  const newName = prompt("Nhập họ tên mới:", contact.name);
  if (newName === null) {
    return;
  }

  const newPhone = prompt("Nhập số điện thoại mới:", contact.phone);
  if (newPhone === null) {
    return;
  }

  const newEmail = prompt("Nhập email mới:", contact.email);
  if (newEmail === null) {
    return;
  }

  let isExit = contacts.some(
    (c, i) =>
      i !== index &&
      (c.phone === newPhone.trim() || c.email === newEmail.trim()),
  );

  if (isExit) {
    alert("Thông tin đã tồn tại");
    return;
  }

  contacts[index] = {
    id: contact.id,
    name: newName.trim(),
    phone: newPhone.trim(),
    email: newEmail.trim(),
  };

  localStorage.setItem("data", JSON.stringify(contacts));

  renderContact();
}
