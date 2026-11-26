// Fecha mínima
const fecha = document.getElementById('fecha');
const manana = new Date();
manana.setDate(manana.getDate() + 1);
const yyyy = manana.getFullYear();
const mm = String(manana.getMonth() + 1).padStart(2, '0');
const dd = String(manana.getDate()).padStart(2, '0');
fecha.min = `${yyyy}-${mm}-${dd}`;

// Domingos Cerrados
fecha.addEventListener('change', () => {
  if (!fecha.value) return;
  const [a, m, d] = fecha.value.split('-').map(Number);
  const diaSemana = new Date(a, m - 1, d).getDay();
  fecha.setCustomValidity(diaSemana === 0 ? 'El taller cierra los domingos' : '');
});

//Cuenta Opcional
const crearCuenta = document.getElementById('crear-cuenta');
const grupoCuenta = document.getElementById('grupo-cuenta');
const clave = document.getElementById('clave');
const clave2 = document.getElementById('clave2');

crearCuenta.addEventListener('change', () => {
  grupoCuenta.disabled = !crearCuenta.checked;
  if (crearCuenta.checked) {
    clave.focus();
  } else {
    clave2.setCustomValidity('');
  }
});

//Contraseñas
function comprobarClaves() {
  clave2.setCustomValidity(
    clave2.value && clave2.value !== clave.value ? 'Las contraseñas no coinciden.' : ''
  );
}
clave.addEventListener('input', comprobarClaves);
clave2.addEventListener('input', comprobarClaves);

//Contador
const averia = document.getElementById('averia');
const contador = document.getElementById('contador');
averia.addEventListener('input', () => {
  contador.textContent = `${averia.value.length} / 500 caracteres`;
});