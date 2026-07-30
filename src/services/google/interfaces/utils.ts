export class Endpoint<Path extends string, ReturnType> {
  constructor(public readonly path: Path) {}
};

