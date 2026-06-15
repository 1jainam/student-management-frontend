import { useAppDispatch, useAppSelector } from "helpers/reduxHooks";
import { showCandidateCredential } from "slices/thunks";

export const useCredential = () => {
  const dispatch = useAppDispatch();

  const hasRemaining = useAppSelector(
    (state) => state.Credential.hasRemaining
  );

  const isLoading = useAppSelector(
    (state) => state.Credential.loading
  );

  const viewCredential = async (candidateId: string) => {

    if (!candidateId) return false;

    return await dispatch(
      showCandidateCredential(candidateId)
    );
  };

  return {
    hasRemaining,
    isLoading,
    viewCredential,
  };
};