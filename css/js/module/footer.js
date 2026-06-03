export function loadFooter() {
  const footerTemplate = `
    <p>&copy; 2014. All rights reserved. Questions?</p>
    <p>Email us at <a href="#" class="text-link">office@product.com</a></p>
  `;

  const footerElement = document.querySelector("footer");
  if (footerElement) {
    footerElement.innerHTML = footerTemplate;
  }
}
