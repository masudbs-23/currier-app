export const errorHandler = (
  fileName: string,
  functionName: string,
  err: Error,
) => {
  try {
    console.log('Error At => ', {
      fileName,
      functionName,
      message: err?.message,
    });
    return err?.message || JSON.stringify(err);
  } catch (error: any) {
    const e = error as Error;
    console.log('errorHandler => ', e?.message);
    return null;
  }
};
