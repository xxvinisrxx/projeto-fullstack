import { whatsappLink } from './whatsapp-link';

describe('whatsappLink', () => {
  it('should add the country code and encode the message', () => {
    expect(whatsappLink('(11) 99999-0000', 'Olá!')).toBe(
      'https://wa.me/5511999990000?text=Ol%C3%A1!',
    );
  });

  it('should keep a number that already has the country code', () => {
    expect(whatsappLink('+55 11 99999-0000', 'Oi')).toBe('https://wa.me/5511999990000?text=Oi');
  });
});
