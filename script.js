/**
 * User Data Deletion Request Page
 * JavaScript functionality for form validation and interactions
 */

'use strict';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

/**
 * Initialize the application
 */
function initApp() {
    const form = document.getElementById('deletion-form');
    if (form) {
        setupFormHandlers(form);
    }
}

/**
 * Validate email format using regex
 * @param {string} email - The email address to validate
 * @returns {boolean} - True if email format is valid, false otherwise
 */
function validateEmail(email) {
    if (!email || typeof email !== 'string') {
        return false;
    }
    
    const trimmedEmail = email.trim();
    if (trimmedEmail.length === 0) {
        return false;
    }
    
    // RFC 5322 compliant email regex (simplified but robust)
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    
    return emailRegex.test(trimmedEmail);
}

/**
 * Validate data selection - at least one data type must be selected
 * @param {Object} dataTypes - Object containing selection state for each data type
 * @param {boolean} dataTypes.accountData - Whether account data is selected
 * @param {boolean} dataTypes.geolocationData - Whether geolocation data is selected
 * @returns {Object} - Validation result with isValid boolean and errors array
 */
function validateDataSelection(dataTypes) {
    const result = {
        isValid: false,
        errors: []
    };
    
    if (!dataTypes || typeof dataTypes !== 'object') {
        result.errors.push('Veuillez sélectionner au moins un type de données à supprimer');
        return result;
    }
    
    const { accountData, geolocationData } = dataTypes;
    
    if (!accountData && !geolocationData) {
        result.errors.push('Veuillez sélectionner au moins un type de données à supprimer');
        return result;
    }
    
    result.isValid = true;
    return result;
}

/**
 * Get the list of retained data types based on selection
 * @param {Object} dataTypes - Object containing selection state for each data type
 * @returns {string[]} - Array of retained data type names
 */
function getRetainedDataTypes(dataTypes) {
    const retained = [];
    
    if (!dataTypes.accountData) {
        retained.push('Données de compte');
    }
    if (!dataTypes.geolocationData) {
        retained.push('Données de géolocalisation');
    }
    
    return retained;
}

/**
 * Validate the entire form
 * @param {Object} formData - The form data to validate
 * @returns {Object} - Validation result with isValid boolean and errors object
 */
function validateForm(formData) {
    const result = {
        isValid: true,
        errors: {}
    };
    
    // Validate email
    if (!validateEmail(formData.email)) {
        result.isValid = false;
        result.errors.email = 'Veuillez entrer une adresse email valide';
    }
    
    // Validate data selection
    const dataValidation = validateDataSelection(formData.dataTypes);
    if (!dataValidation.isValid) {
        result.isValid = false;
        result.errors.dataTypes = dataValidation.errors[0];
    }
    
    // Validate confirmation
    if (!formData.confirmation) {
        result.isValid = false;
        result.errors.confirmation = 'Veuillez confirmer votre demande de suppression';
    }
    
    return result;
}

/**
 * Setup form event handlers
 * @param {HTMLFormElement} form - The form element
 */
function setupFormHandlers(form) {
    const deleteAllCheckbox = document.getElementById('delete-all');
    const accountDataCheckbox = document.getElementById('account-data');
    const geolocationDataCheckbox = document.getElementById('geolocation-data');
    const retainedDataMessage = document.getElementById('retained-data-message');
    const retainedDataList = document.getElementById('retained-data-list');
    
    // Handle "delete all" checkbox
    if (deleteAllCheckbox) {
        deleteAllCheckbox.addEventListener('change', function() {
            if (this.checked) {
                if (accountDataCheckbox) accountDataCheckbox.checked = true;
                if (geolocationDataCheckbox) geolocationDataCheckbox.checked = true;
            }
            updateRetainedDataDisplay();
        });
    }
    
    // Handle individual data type checkboxes
    [accountDataCheckbox, geolocationDataCheckbox].forEach(function(checkbox) {
        if (checkbox) {
            checkbox.addEventListener('change', function() {
                // Update delete all checkbox state
                if (deleteAllCheckbox) {
                    deleteAllCheckbox.checked = accountDataCheckbox.checked && geolocationDataCheckbox.checked;
                }
                updateRetainedDataDisplay();
            });
        }
    });
    
    // Handle form submission
    form.addEventListener('submit', handleFormSubmit);
    
    /**
     * Update the retained data display based on current selection
     */
    function updateRetainedDataDisplay() {
        const dataTypes = {
            accountData: accountDataCheckbox ? accountDataCheckbox.checked : false,
            geolocationData: geolocationDataCheckbox ? geolocationDataCheckbox.checked : false
        };
        
        const retained = getRetainedDataTypes(dataTypes);
        
        if (retainedDataMessage && retainedDataList) {
            if (retained.length > 0 && (dataTypes.accountData || dataTypes.geolocationData)) {
                retainedDataMessage.style.display = 'block';
                retainedDataList.innerHTML = retained.map(function(item) {
                    return '<li>' + item + '</li>';
                }).join('');
            } else {
                retainedDataMessage.style.display = 'none';
            }
        }
    }
}

/**
 * Handle form submission
 * @param {Event} event - The submit event
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const emailInput = document.getElementById('email');
    const accountDataCheckbox = document.getElementById('account-data');
    const geolocationDataCheckbox = document.getElementById('geolocation-data');
    const confirmationCheckbox = document.getElementById('confirmation');
    
    // Clear previous errors
    clearErrors();
    
    // Gather form data
    const formData = {
        email: emailInput ? emailInput.value : '',
        dataTypes: {
            accountData: accountDataCheckbox ? accountDataCheckbox.checked : false,
            geolocationData: geolocationDataCheckbox ? geolocationDataCheckbox.checked : false
        },
        confirmation: confirmationCheckbox ? confirmationCheckbox.checked : false
    };
    
    // Validate form
    const validation = validateForm(formData);
    
    if (!validation.isValid) {
        displayErrors(validation.errors);
        // Focus on first error field
        if (validation.errors.email && emailInput) {
            emailInput.focus();
        } else if (validation.errors.dataTypes && accountDataCheckbox) {
            accountDataCheckbox.focus();
        } else if (validation.errors.confirmation && confirmationCheckbox) {
            confirmationCheckbox.focus();
        }
        return;
    }
    
    // Form is valid - submit via mailto
    submitDeletionRequest(formData);
}

/**
 * Clear all error messages
 */
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(function(el) {
        el.textContent = '';
        el.style.display = 'none';
    });
    
    const errorInputs = document.querySelectorAll('.input-error');
    errorInputs.forEach(function(el) {
        el.classList.remove('input-error');
    });
}

/**
 * Display validation errors
 * @param {Object} errors - Object containing error messages by field
 */
function displayErrors(errors) {
    Object.keys(errors).forEach(function(field) {
        const errorElement = document.getElementById(field + '-error');
        const inputElement = document.getElementById(field) || 
                            document.getElementById(field.replace('dataTypes', 'account-data'));
        
        if (errorElement) {
            errorElement.textContent = errors[field];
            errorElement.style.display = 'block';
        }
        
        if (inputElement) {
            inputElement.classList.add('input-error');
        }
    });
}

/**
 * Submit the deletion request via mailto link
 * @param {Object} formData - The validated form data
 */
function submitDeletionRequest(formData) {
    const dataTypesText = [];
    if (formData.dataTypes.accountData) {
        dataTypesText.push('- Données de compte');
    }
    if (formData.dataTypes.geolocationData) {
        dataTypesText.push('- Données de géolocalisation');
    }
    
    const subject = encodeURIComponent('Demande de suppression de données - Coecept');
    const body = encodeURIComponent(
        'Bonjour,\n\n' +
        'Je souhaite demander la suppression de mes données personnelles.\n\n' +
        'Email du compte : ' + formData.email + '\n\n' +
        'Types de données à supprimer :\n' +
        dataTypesText.join('\n') + '\n\n' +
        'Je confirme avoir pris connaissance des conséquences de cette suppression.\n\n' +
        'Cordialement'
    );
    
    const mailtoLink = 'mailto:contact@coecept.com?subject=' + subject + '&body=' + body;
    
    // Show success message
    showSuccessMessage();
    
    // Open email client
    window.location.href = mailtoLink;
}

/**
 * Show success confirmation message
 */
function showSuccessMessage() {
    const successMessage = document.getElementById('success-message');
    const form = document.getElementById('deletion-form');
    
    if (successMessage) {
        successMessage.style.display = 'block';
        successMessage.focus();
    }
    
    if (form) {
        form.style.display = 'none';
    }
}

// Export functions for testing (if in module environment)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateEmail,
        validateDataSelection,
        validateForm,
        getRetainedDataTypes
    };
}
