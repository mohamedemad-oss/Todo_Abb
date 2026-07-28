let all_inputs = document.querySelectorAll("input");
let product_name = document.getElementById("product_name");
let product_category = document.getElementById("product_category");
let cost_inputs = document.querySelectorAll("#cost_inputs input");
let tax_value = document.getElementById("tax_value");
let product_image = document.getElementById("product_image");
let product_count = document.getElementById("product_count");
let add_product_btn = document.getElementById("add_product_btn");
let reset_inputs_btn = document.getElementById("reset_inputs_btn");
let no_Products = document.getElementById("no_Products");
let box_all_Products = document.getElementById("box_all_Products");
let tbody = document.getElementById("tbody");
let layout = document.querySelector(".layout");
let remove_all_btn = document.getElementById("remove_all_btn");
let span_count = document.querySelector("#remove_all_btn  span");
//
let mode = "create";
let global_id;
// all_inputs_in array
let all_products;
if (localStorage.local_all_products != null) {
  all_products = JSON.parse(localStorage.getItem("local_all_products"));
} else {
  all_products = [];
}
// reset_all inputs
let reset_all_inputs = () => {
  if (mode == "update") {
    mode = "create";
    add_product_btn.innerHTML = "Add Yor Product";
    add_product_btn.classList.replace("btn-warning", "btn-info");
    reset_inputs_btn.classList.replace("btn-danger", "btn-warning");
    reset_inputs_btn.innerHTML = "Reset Inputs";
    product_count.style.display = "block";
  }
  all_inputs.forEach((item) => {
    item.value = "";
  });
};
reset_inputs_btn.addEventListener("click", reset_all_inputs);
// validation inputs function
let Validation_inputs = (input) => {
  let value = input.value.trim();
  let error_element = input.nextElementSibling;
  let isValid = true;
  let error_message = "";

  switch (input.id) {
    case "product_name":
      if (value === "" || value.length < 3) {
        isValid = false;
        error_message = `${input.placeholder} Must Be 3 Char`;
      }
      break;
    case "product_category":
      if (value === "") {
        isValid = false;
        error_message = `${input.placeholder} is Required`;
      }
  }
  if (error_element && error_element.classList.contains("error_message")) {
    if (!isValid) {
      input.classList.add("is-invalid");
      error_element.classList.remove("d-none");
      error_element.innerHTML = error_message;
    } else {
      input.classList.remove("is-invalid");
      error_element.classList.add("d-none");
      error_element.innerHTML = "";
    }
  }
  return isValid;
};
all_inputs.forEach((item) => {
  item.addEventListener("input", () => Validation_inputs(item));
});
let Validation_form = () => {
  // فحص حقل الاسم وحقل القسم فقط لأنهم اللي عليهم القيمة
  let isNameValid = Validation_inputs(product_name);
  let isCategoryValid = Validation_inputs(product_category);

  // مش هيعدي غير لو الاتنين true (سلام)
  return isNameValid && isCategoryValid;
};
// check_empty_product
let check_empty_product = () => {
  if (tbody.childElementCount == 0 && localStorage.local_all_products == null) {
    // 1. لو مفيش منتجات: إظهار رسالة "مفيش منتجات" وإخفاء الجدول والزرار
    no_Products.style.display = "block";
    box_all_Products.style.display = "none";
    if (remove_all_btn) remove_all_btn.style.display = "none";
  } else {
    // 2. لو في منتجات: إخفاء الرسالة وإظهار الجدول والزرار
    no_Products.style.display = "none";
    box_all_Products.style.display = "block";
    if (remove_all_btn) remove_all_btn.style.display = "block";
  }
};
check_empty_product();
// calc your product cost
let product_cost = () => {
  let cost = cost_inputs[0].value;
  let tax = cost_inputs[1].value;
  let discount = cost_inputs[2].value;
  let my_profit = cost_inputs[3].value;

  let tax_cost = +cost * (+tax / 100);
  tax_value.innerHTML = `${Math.ceil(+tax_cost)}$`;

  let product_after_tax_profit = +tax_cost + +cost + +my_profit;
  let discount_cost = product_after_tax_profit * (discount / 100);
  cost_inputs[4].value = Math.ceil(product_after_tax_profit - discount_cost);
  cost_inputs[5].value = Math.ceil(
    product_after_tax_profit - discount_cost - (+tax_cost + +cost),
  );
};
cost_inputs.forEach((item) => {
  item.addEventListener("keyup", product_cost);
});
//count_update
let update_count = () => {
  span_count.innerHTML = all_products.length;
};
update_count();
// create object
let Create_new_Product_object = () => {
  if (!Validation_form()) return;
  let New_product = {
    name: product_name.value,
    category: product_category.value,
    cost: cost_inputs[0].value,
    tax: cost_inputs[1].value,
    discount: cost_inputs[2].value,
    my_profit: cost_inputs[3].value,
    sale_cost: cost_inputs[4].value,
    net_profit: cost_inputs[5].value,
    image: product_image.value,
    count: product_count.value,
  };
  if (mode == "create") {
    if (New_product.count <= 0) {
      all_products.push(New_product);
    } else {
      for (let i = 1; i <= New_product.count; i++) {
        all_products.push(New_product);
      }
    }
  } else {
    all_products[global_id] = New_product;
    mode = "create";
    add_product_btn.innerHTML = "Add Yor Product";
    add_product_btn.classList.replace("btn-warning", "btn-info");
    reset_inputs_btn.classList.replace("btn-danger", "btn-warning");
    reset_inputs_btn.innerHTML = "Reset Inputs";
    product_count.style.display = "block";
  }
  console.log(all_products);
  localStorage.setItem("local_all_products", JSON.stringify(all_products));
  check_empty_product();
  show_data();
  reset_all_inputs();
  update_count();
};
add_product_btn.addEventListener("click", Create_new_Product_object);
check_empty_product();
// show data
let show_data = () => {
  let Table_row = "";
  for (let i = 0; i < all_products.length; i++) {
    Table_row += `  <tr>
                  <td>${i + 1}</td>
                  <td>${all_products[i].name}</td>
                  <td>${all_products[i].category}</td>
                  <td><i onclick="show_modal_data(${i})" class="text-info fa-solid fa-eye"></i></td>
                  <td><i onclick="update_product(${i})" class="text-warning fa-solid fa-pen-to-square"></i></td>
                  <td><i onclick="delete_one_item(${i})" class="text-danger fa-solid fa-trash-can"></i></td>
                </tr>`;
  }
  tbody.innerHTML = Table_row;
  update_count();
};
show_data();
// show one item
let show_modal_data = (index) => {
  console.log(index);
  layout.classList.remove("none");
  layout.innerHTML = `   
      <div class="modal" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Modal title</h5>
            </div>
            <div class="modal-body">
              <img width='120'src='${all_products[index].image || "https://via.placeholder.com/120"}' class="img-fluid rounded mb-3">
              <hr>
              <h5>name:${all_products[index].name}</h5>
              <hr>
              <h5>category:${all_products[index].category}</h5>
              <hr>
              <h5>cost:${all_products[index].cost}</h5>
              <hr>
              <h5>tax:${all_products[index].tax}</h5>
              <hr>
              <h5>my_profit:${all_products[index].my_profit}</h5>
              <hr>
              <h5>discount:${all_products[index].discount}</h5>
              <hr>
              <h5>sale_cost:${all_products[index].sale_cost}</h5>
              <hr>
              <h5>net_profit:${all_products[index].net_profit}</h5>
              <hr>
             
            </div>
            <div class="modal-footer">
              <button
                type="button"
                onclick="close_modal_data()"
                class="btn btn-secondary btn_close_white"data-bs-dismiss="modal">
                Close</button>
            </div>
          </div>
        </div>
      </div>`;
};
let close_modal_data = () => {
  layout.classList.add("none");
  layout.innerHTML = "";
};
// delete_one_item
let delete_one_item = (index) => {
  all_products.splice(index, 1);
  localStorage.local_all_products = JSON.stringify(all_products);

  if (JSON.parse(localStorage.local_all_products).length == 0) {
    localStorage.removeItem("local_all_products");
  }
  show_data();
  check_empty_product();
};
//update_product
let update_product = (index) => {
  global_id = index;
  mode = "update";
  product_name.value = all_products[index].name;
  product_category.value = all_products[index].category;
  cost_inputs[0].value = all_products[index].cost;
  cost_inputs[1].value = all_products[index].tax;
  cost_inputs[2].value = all_products[index].discount;
  cost_inputs[3].value = all_products[index].my_profit;
  cost_inputs[4].value = all_products[index].sale_cost;
  cost_inputs[5].value = all_products[index].net_profit;
  product_image.value = all_products[index].image;

  add_product_btn.innerHTML = "Update Yor Product";
  add_product_btn.classList.replace("btn-info", "btn-warning");
  reset_inputs_btn.classList.replace("btn-warning", "btn-danger");

  reset_inputs_btn.innerHTML = "Cancel Update";
  product_count.style.display = "none";
};
let Remove_all = () => {
  if (confirm("Are You Sure!")) {
    all_products = [];
    localStorage.removeItem("local_all_products");
    show_data();
    check_empty_product();
  }
};
remove_all_btn.addEventListener("click", Remove_all);
