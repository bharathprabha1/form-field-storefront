<?php
declare(strict_types=1);
namespace FormField\Collection\Block;

use Magento\Catalog\Block\Product\AbstractProduct;
use Magento\Catalog\Block\Product\Context;
use Magento\Catalog\Model\ResourceModel\Product\CollectionFactory;
use Magento\Catalog\Model\Product\Visibility;

class Grid extends AbstractProduct
{
    public function __construct(
        Context $context,
        private readonly CollectionFactory $collectionFactory,
        private readonly Visibility $visibility,
        array $data = []
    ) {
        parent::__construct($context, $data);
    }

    public function getFeaturedProducts()
    {
        return $this->collectionFactory->create()
            ->addAttributeToSelect(['name', 'price', 'small_image'])
            ->addStoreFilter()
            ->addAttributeToFilter('status', 1)
            ->setVisibility($this->visibility->getVisibleInCatalogIds())
            ->setOrder('entity_id', 'DESC')
            ->setPageSize(4);
    }
}
