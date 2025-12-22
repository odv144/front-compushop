import PropTypes from 'prop-types';
import { Avatar, AvatarBadge, Text } from "@chakra-ui/react";
import imagenCarrito from '/img/carrito.png'
export const BadgeCarrito = ({value}) => {
  return (
    <Avatar src={imagenCarrito} >
    <AvatarBadge width='1.3em' bg='teal'>
      <Text fontSize={'xs'} color={'white'}>{value}</Text>
    </AvatarBadge>
  </Avatar>
  );
};

BadgeCarrito.propTypes = {
  value: PropTypes.number.isRequired,
};

