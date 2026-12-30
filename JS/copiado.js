const enlaceCorreo = document.querySelector('a[href^="mailto:"]')

enlaceCorreo.addEventListener('click', async (event) => {
  event.preventDefault();

  const correo = 'zintiamaciaadan@gmail.com';
  const textoOriginal = enlaceCorreo.textContent;

  try {
    await navigator.clipboard.writeText(correo);
  } catch (err) {
    const inputTemp = document.createElement('input');
    inputTemp.value = correo;
    document.body.appendChild(inputTemp);
    inputTemp.select();
    document.execCommand('copy');
    document.body.removeChild(inputTemp);
  }

  enlaceCorreo.textContent = '¡Correo copiado!';
  setTimeout(() => {
    enlaceCorreo.textContent = textoOriginal;
  }, 2000);
});