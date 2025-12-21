import { useEffect } from 'react';

/**
 * Custom hook for keyboard accessibility
 * Handles Enter, Escape, Arrow keys, and more
 */
export const useKeyboardNavigation = () => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Escape key - Close modals, menus, etc.
            if (e.key === 'Escape') {
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.mobile-menu.active');
                if (mobileMenu) {
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }

                // Close any open modals
                const modal = document.querySelector('.modal.active');
                if (modal) {
                    modal.classList.remove('active');
                }

                // Remove focus from search/input
                if (document.activeElement.tagName === 'INPUT') {
                    document.activeElement.blur();
                }
            }

            // Enter key - Activate focused element
            if (e.key === 'Enter' && !e.shiftKey) {
                const activeElement = document.activeElement;

                // Don't interfere with form submissions
                if (activeElement.tagName === 'TEXTAREA') return;
                if (activeElement.tagName === 'BUTTON' && activeElement.type === 'submit') return;

                // Trigger click on focused interactive elements
                if (activeElement.classList.contains('service-card-modern') ||
                    activeElement.classList.contains('gallery-item-modern') ||
                    activeElement.classList.contains('feature-item')) {
                    activeElement.click();
                }
            }

            // Arrow keys - Navigate through items
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                const focusableElements = Array.from(
                    document.querySelectorAll(
                        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
                    )
                );

                const currentIndex = focusableElements.indexOf(document.activeElement);

                if (currentIndex === -1) return;

                let nextIndex;

                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    nextIndex = (currentIndex + 1) % focusableElements.length;
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    nextIndex = currentIndex - 1 < 0 ? focusableElements.length - 1 : currentIndex - 1;
                }

                if (nextIndex !== undefined) {
                    focusableElements[nextIndex].focus();
                }
            }

            // Ctrl/Cmd + K - Focus search (if you add search later)
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                const searchInput = document.querySelector('input[type="search"]');
                if (searchInput) searchInput.focus();
            }

            // Tab - Trap focus in modals
            if (e.key === 'Tab') {
                const modal = document.querySelector('.modal.active');
                if (modal) {
                    const focusableElements = modal.querySelectorAll(
                        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
                    );

                    if (focusableElements.length === 0) return;

                    const firstElement = focusableElements[0];
                    const lastElement = focusableElements[focusableElements.length - 1];

                    if (e.shiftKey && document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    } else if (!e.shiftKey && document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);
};

/**
 * Make an element keyboard accessible
 * @param {Function} onClick - Click handler
 * @param {Object} options - Additional options
 */
export const useKeyboardClick = (onClick, options = {}) => {
    const { disabled = false } = options;

    const handleKeyDown = (e) => {
        if (disabled) return;

        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick(e);
        }
    };

    return {
        onClick: disabled ? undefined : onClick,
        onKeyDown: handleKeyDown,
        tabIndex: disabled ? -1 : 0,
        role: options.role || 'button',
    };
};

export default useKeyboardNavigation;
