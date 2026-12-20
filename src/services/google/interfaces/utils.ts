export class Endpoint<Path extends string, ReturnType> {
  constructor(public readonly path: Path) {}
};

type ExtractUrlParams<T extends string> = T extends `/${infer _}/{${infer Resource}}${infer Rest}` 
                                            ? Resource | ExtractUrlParams<Rest> :
                                            never;


export type EndpointParams<T extends string> = {
    [key in ExtractUrlParams<T>] : string | number;
};

