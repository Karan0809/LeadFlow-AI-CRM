interface IResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

const sendResponse = <T>(
  res: any,
  statusCode: number,
  payload: IResponse<T>
) => {

  res.status(statusCode).json(payload);

};

export default sendResponse;