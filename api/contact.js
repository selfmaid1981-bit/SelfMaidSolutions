import { intake } from '../server/trio-intake.mjs';

export default function contact(req, res) {
  return intake(req, res, 'contact');
}
