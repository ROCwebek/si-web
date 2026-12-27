// What a delete action returns to ConfirmDelete. "" when it succeeded.
export type DeleteState = {
  error: string;
};

export type DeleteAction = (
  state: DeleteState,
  formData: FormData,
) => Promise<DeleteState>;
