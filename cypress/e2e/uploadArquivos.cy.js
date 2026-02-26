export function fileUploadTest({
    entityName,
    loginCommand,
    route,
    editButton,
    fileInput,
    addButton,
    successAssert,
    invalidFormatAssert,
    maxSizeAssert,
    previewButton,
    previewAssert,
    removeButton,
    removeConfirmButton,
    removeSuccessAssert,
    validFiles = [],
    invalidFiles = [],
    oversizedFile = null,
    multipleFiles = []
}) {

    describe(`Upload de arquivos - ${entityName}`, () => {

        beforeEach(() => {
            cy[loginCommand]();
            cy.visit(route);
            cy[editButton]().click();
        });

        it('Deve permitir upload de arquivo válido', () => {
            validFiles.forEach(file => {
                cy.get(fileInput).selectFile(file);
                cy.contains(addButton).click();
            });
            cy[successAssert]();
        });

        it('Não deve permitir formatos inválidos', () => {
            invalidFiles.forEach(file => {
                cy.get(fileInput).selectFile(file);
                cy[invalidFormatAssert]();
            });
        });

        if (oversizedFile) {
            it('Não deve permitir upload acima do tamanho máximo', () => {
                cy.get(fileInput).selectFile(oversizedFile);
                cy[maxSizeAssert]();
            });
        }

        if (multipleFiles.length) {
            it('Deve permitir upload múltiplo', () => {
                cy.get(fileInput).selectFile(multipleFiles);
                cy[successAssert]();
            });
        }

        it('Deve visualizar arquivo enviado', () => {
            cy[previewButton]().click();
            cy[previewAssert]();
        });

        it('Deve remover arquivo enviado', () => {
            cy.contains(removeButton).click();
            cy.get(removeConfirmButton).click();
            cy[removeSuccessAssert]();
        });

    });

}