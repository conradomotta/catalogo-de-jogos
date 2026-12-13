export class ErroDaAplicacao extends Error  {
    constructor(mensagem, statusCode) {
        super(mensagem);
        this.name = new.target.name;
        this.statusCode = statusCode;
    }
}

export class ErroDeValidacao extends ErroDaAplicacao {
    constructor(mensagem) {
        super(mensagem, 400);
    }
}

export class ErroNaoEncontrado extends ErroDaAplicacao {
    constructor(mensagem) {
        super(mensagem, 404);
    }
}

export class ErroDeConflito extends ErroDaAplicacao {
    constructor(mensagem) {
        super(mensagem, 409);
    }
}
