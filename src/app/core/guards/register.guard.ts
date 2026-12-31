import { CanDeactivateFn } from '@angular/router';
import { RegisterComponent } from '../../pages/register/register.component';
import Swal from 'sweetalert2';

export const registerGuard: CanDeactivateFn<RegisterComponent> = async (component, currentRoute, currentState, nextState) => {
  if (!component.isRegistered() && component.registrationForm.valid) {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'Any unsaved changes will be lost.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, leave',
      cancelButtonText: 'No, stay',
    });

    return result.isConfirmed;
  }
  return true;
};
