<script setup lang="ts">
withDefaults(
    defineProps<{
        variant?: 'default' | 'outline' | 'danger'
        type?: 'button' | 'submit'
        disabled?: boolean
    }>(),
    {
        variant: 'default',
        type: 'button',
        disabled: false
    }
)
</script>

<template>
    <button :type="type" :disabled="disabled" :class="['btn', `btn-${variant}`]">
        <slot />
    </button>
</template>

<style scoped>
.btn {
    cursor: pointer;
    border-radius: 8px;
    padding: 9px 18px;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
}

.btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.btn-default {
    background-color: #091D9E;
    color: white;
    border: 2px solid #091D9E;
    transition: background-color 0.3s ease-out;
}

.btn-default:hover:not(:disabled) {
    background-color: #061473;
    border-color: #061473;
}

.btn-outline {
    background-color: inherit;
    color: #091D9E;
    border: 2px solid #091D9E;
    transition: all 0.3s ease-out;
}

.btn-outline:hover:not(:disabled) {
    background-color: #091D9E;
    color: white;
}

.btn-danger {
    background-color: inherit;
    color: #DC2626;
    border: 2px solid #DC2626;
    transition: all 0.3s ease-out;
}

.btn-danger:hover:not(:disabled) {
    background-color: #DC2626;
    color: white;
}
</style>