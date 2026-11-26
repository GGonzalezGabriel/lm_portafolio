  const fecha = document.getElementById('fecha_nacimiento');
  fecha.addEventListener('change', () => {
    const limite = new Date();
    limite.setFullYear(limite.getFullYear() - 16);
    fecha.setCustomValidity(
      new Date(fecha.value) > limite ? 'Debes tener al menos 16 años.' : ''
    );
  });