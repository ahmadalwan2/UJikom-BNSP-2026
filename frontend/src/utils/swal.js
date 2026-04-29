import Swal from 'sweetalert2';

export const showSuccess = (title, text) => {
  return Swal.fire({
    title: title,
    text: text,
    icon: 'success',
    confirmButtonColor: '#FF6B00',
    cancelButtonColor: '#64748B',
    borderRadius: '24px',
    customClass: {
      popup: 'lumira-swal-popup',
      confirmButton: 'btn-primary',
    }
  });
};

export const showConfirm = (title, text) => {
  return Swal.fire({
    title: title,
    text: text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#FF6B00',
    cancelButtonColor: '#64748B',
    confirmButtonText: 'Ya, Lanjutkan',
    cancelButtonText: 'Batal',
    borderRadius: '24px',
  });
};

export const showToast = (title, icon = 'success') => {
  const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer)
      toast.addEventListener('mouseleave', Swal.resumeTimer)
    }
  });

  Toast.fire({
    icon: icon,
    title: title
  });
};
export const showPrompt = (title, placeholder) => {
  return Swal.fire({
    title: title,
    input: 'text',
    inputPlaceholder: placeholder,
    showCancelButton: true,
    confirmButtonColor: '#FF6B00',
    cancelButtonColor: '#64748B',
    confirmButtonText: 'Submit',
    borderRadius: '24px',
  });
};
