import test from "node:test";
import assert from "node:assert/strict";
import {cloneViniTemplate,prepareSite,siteDocumentSchema} from "../src/static/sites.js";
import {whatsappMessageFromUrl,whatsappWithMessage} from "../src/static/whatsappContact.js";

const inquiry="Halo Teh Vini! 👋\n\nSaya sudah melihat website profil NAMINA milik Teteh. Keren banget, tampilannya profesional dan beda dari website profil biasanya! 😍\n\nSaya juga tertarik punya website profil pribadi seperti punya Teteh.\n\nBoleh dibantu buatkan website NAMINA untuk saya juga, Teh?";

test("mitra can save and publish a client-specific WhatsApp auto-message, with emoji and line breaks",()=>{
 const client=cloneViniTemplate("contoh-klien-wa");
 const original=client.content.original!;
 original.contactUrl="https://wa.me/628194711184";
 original.contactLabel="Hubungi Saya";
 original.contactMessage=inquiry;
 const draft=siteDocumentSchema.parse(prepareSite(client));
 const roundTrip=siteDocumentSchema.parse(JSON.parse(JSON.stringify(draft)));
 assert.equal(roundTrip.content.original?.contactMessage,inquiry);
 const link=whatsappWithMessage(roundTrip.content.original!.contactUrl,roundTrip.content.original!.contactMessage);
 const url=new URL(link);
 assert.equal(url.hostname,"wa.me");
 assert.equal(url.pathname,"/628194711184");
 assert.equal(url.searchParams.get("text"),inquiry);
 assert.ok(link.includes("%F0%9F%91%8B"),"emoji must be encoded");
 assert.ok(link.includes("%0A%0A"),"paragraph breaks must be encoded");
});

test("legacy WhatsApp links retain their existing text when the number changes",()=>{
 const legacy="https://wa.me/628123456789?text="+encodeURIComponent(inquiry);
 const extracted=whatsappMessageFromUrl(legacy);
 assert.equal(extracted,inquiry);
 const replacement=whatsappWithMessage("https://wa.me/62811222333",extracted);
 assert.equal(new URL(replacement).searchParams.get("text"),inquiry);
 assert.equal(new URL(replacement).pathname,"/62811222333");
});

test("editing messages never modifies a different client or the original template",()=>{
 const first=cloneViniTemplate("satu-klien");
 const second=cloneViniTemplate("dua-klien");
 const old=second.content.original!.contactMessage;
 first.content.original!.contactMessage="Halo, saya tertarik konsultasi.";
 assert.equal(second.content.original!.contactMessage,old);
 assert.equal(new URL(whatsappWithMessage(first.content.original!.contactUrl,"")).searchParams.has("text"),false);
 assert.equal(siteDocumentSchema.safeParse({...first,content:{...first.content,original:{...first.content.original!,contactMessage:"a".repeat(1501)}}}).success,false);
});
