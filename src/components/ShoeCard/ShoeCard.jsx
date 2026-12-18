import React from 'react';
import styled from 'styled-components';

import { COLORS, WEIGHTS } from '../../constants';
import { formatPrice, pluralize, isNewShoe } from '../../utils';
import Spacer from '../Spacer';

const ShoeCard = ({
  slug,
  name,
  imageSrc,
  price,
  salePrice,
  releaseDate,
  numOfColors,
}) => {
  // There are 3 variants possible, based on the props:
  //   - new-release
  //   - on-sale
  //   - default
  //
  // Any shoe released in the last month will be considered
  // `new-release`. Any shoe with a `salePrice` will be
  // on-sale. In theory, it is possible for a shoe to be
  // both on-sale and new-release, but in this case, `on-sale`
  // will triumph and be the variant used.
  // prettier-ignore
  const variant = typeof salePrice === 'number'
    ? 'on-sale'
    : isNewShoe(releaseDate)
      ? 'new-release'
      : 'default';


	let variantText = '';
	let variantColor = null;
	let variantDisabled = true;

	if(variant === 'on-sale'){
		variantText = 'Sale';
		variantColor = COLORS.primary;
		variantDisabled = false;
	}
	else if(variant === 'new-release'){
		variantText = 'Just Released!';
		variantColor = COLORS.secondary;
		variantDisabled = false;
	}
	else{
		variantText = '';
		variantColor = COLORS.black;
	}


  return (
    <Link href={`/shoe/${slug}`}>
      <Wrapper>
        <ImageWrapper>
          <Image alt="" src={imageSrc} />
        </ImageWrapper>
        <Spacer size={12} />
        <Row>
          <Name>{name}</Name>
          <Price isSale={variant ==='on-sale'}>{formatPrice(price)}</Price>
        </Row>
        <Row>
          <ColorInfo>{pluralize('Color', numOfColors)}</ColorInfo>
		  <SalePrice isSale={variant ==='on-sale'}>{ formatPrice(salePrice) }</SalePrice>
        </Row>
		<Variant variantColor={variantColor} variantDisabled={variantDisabled}>{ variantText }</Variant>
      </Wrapper>
    </Link>
  );
};

const Variant = styled.div`
	display: ${p => p.variantDisabled ? 'none': 'block'};
	position: absolute;
	top: 12px;
	right: -4px;
	background-color: ${p => p.variantColor};
	color: ${COLORS.white};
	padding: 8px;
	border-radius: 2px;
	font-weight: 700;
	font-size: 0.875rem;
`;

const Link = styled.a`
  text-decoration: none;
  color: inherit;
  flex: 1 1 340px;
`;

const SalePrice = styled.span`
	display: ${p => !p.isSale && 'none'};
  	font-weight: ${WEIGHTS.medium};
  	color: ${COLORS.primary};
`;

const Wrapper = styled.article`
	position: relative;
`;

const ImageWrapper = styled.div`
  position: relative;
`;

const Image = styled.img`
	display: block;
	width: 100%;
	border-radius: 16px 16px 4px 4px;
`;

const Row = styled.div`
  font-size: 1rem;
	display: flex;
	justify-content: space-between;
`;

const Name = styled.h3`
  font-weight: ${WEIGHTS.medium};
  color: ${COLORS.gray[900]};
`;

const Price = styled.span`
	text-decoration: ${p => p.isSale && 'line-through'};
	color: ${p => p.isSale && COLORS.gray[700]};
`;

const ColorInfo = styled.p`
  color: ${COLORS.gray[700]};
`;


export default ShoeCard;
