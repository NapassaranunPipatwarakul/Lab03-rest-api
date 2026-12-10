// Example
//ProuctsController & ProductsService

//ProuctsController

    // @Get()
    // findAll() {
    //     return this.productsService.findAll(category ? Number(category) : undefined); <==========
    // }


//ProuctsService

    // findAll(): Promise<Product[]> {
    //     return this.productsRepo.find({
    //         where: categoryId ? { categoryId } : {}, <==============
    //         relation: ['category'],
    //         order: { id: 'ASC' } 
    // });
    // }
