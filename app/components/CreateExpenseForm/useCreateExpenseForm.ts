import { useExpensesStore } from "~/stores/expenses/index";
import { type Expense } from "~/types/Expense";
import { toast } from "@steveyuowo/vue-hot-toast";
import { parseMonetaryString } from "~/helpers/parsers";

export default function useCreateExpenseForm() {
  const expensesStore = useExpensesStore();
  const formDialog = ref<HTMLDialogElement | null>(null);

  const amountModelInput = ref("");
  const amountErrorMessage = ref("");
  const itemType = ref("");

  function create(formData: Expense): void {
    if (formData.type !== "note" && !validAmount()) {
      return;
    }

    formData.amount = formData.type === "note" ? 0 : parseMonetaryString(amountModelInput.value);
    if (formData.type === "note") formData.calculate = "n";
    expensesStore.create(formData);
    formDialog.value?.close();
    toast.success("Cadastrado");
    resetForm();
  }

  function validAmount(): boolean {
    const numericValue = parseMonetaryString(amountModelInput.value);

    if (!Number.isFinite(numericValue) || numericValue < 0 || !/^\d+(?:\.\d{3})*,\d{2}$/.test(amountModelInput.value)) {
      amountErrorMessage.value = "Informe um valor válido";
      return false;
    }

    amountErrorMessage.value = "";
    return true;
  }

  function openFormDialog(): void {
    resetForm();
    formDialog.value?.showModal();
  }

  function closeFormDialog(): void {
    formDialog.value?.close();
  }

  function resetForm(): void {
    const form: HTMLFormElement | null = document.querySelector(
      "#createExpenseDialog form"
    );

    if (form) {
      form.reset();
    }

    amountModelInput.value = "0,00";
    amountErrorMessage.value = "";
    itemType.value = "";
  }

  return {
    amountModelInput,
    formDialog,
    create,
    openFormDialog,
    closeFormDialog,
    amountErrorMessage,
    itemType,
  };
}
