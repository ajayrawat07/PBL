package com.edulearn.result;

import com.lowagie.text.*;
import com.lowagie.text.pdf.*;
import org.springframework.stereotype.Component;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

@Component
public class PdfCertificateGenerator {

    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("MMMM d, yyyy")
            .withZone(ZoneId.systemDefault());

    public byte[] generatePdf(Certificate cert) {
        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            // Landscape A4 (842 x 595 points)
            Document document = new Document(PageSize.A4.rotate(), 40, 40, 40, 40);
            PdfWriter writer = PdfWriter.getInstance(document, out);

            document.open();

            PdfContentByte cb = writer.getDirectContent();
            float width = PageSize.A4.rotate().getWidth();
            float height = PageSize.A4.rotate().getHeight();

            // 1. Draw elegant outer frame with corner accents
            Color primaryBlue = new Color(0, 86, 210); // Coursera-like vivid royal blue #0056D2
            Color lightBorder = new Color(180, 205, 237);
            Color darkBorder = new Color(44, 82, 130);
            Color softBadgeBg = new Color(229, 240, 255); // #E5F0FF

            // Outer delicate double border
            cb.setColorStroke(darkBorder);
            cb.setLineWidth(1.5f);
            cb.rectangle(24, 24, width - 48, height - 48);
            cb.stroke();

            cb.setLineWidth(0.6f);
            cb.setColorStroke(lightBorder);
            cb.rectangle(28, 28, width - 56, height - 56);
            cb.stroke();

            // Corner square notches
            drawCornerAccent(cb, 20, 20);
            drawCornerAccent(cb, width - 28, 20);
            drawCornerAccent(cb, 20, height - 28);
            drawCornerAccent(cb, width - 28, height - 28);

            // 2. Right-side decorative ribbon banner (like the Coursera badge ribbon)
            float ribbonWidth = 200f;
            float ribbonRight = width - 60f;
            float ribbonLeft = ribbonRight - ribbonWidth;
            float ribbonTop = height - 24f;
            float ribbonBottom = height - 330f;

            // Draw ribbon background polygon with downward chevron notch
            cb.setColorFill(softBadgeBg);
            cb.setColorStroke(new Color(190, 215, 248));
            cb.setLineWidth(1f);

            cb.moveTo(ribbonLeft, ribbonTop);
            cb.lineTo(ribbonRight, ribbonTop);
            cb.lineTo(ribbonRight, ribbonBottom);
            cb.lineTo(ribbonLeft + (ribbonWidth / 2f), ribbonBottom - 35f); // chevron point
            cb.lineTo(ribbonLeft, ribbonBottom);
            cb.closePathFillStroke();

            // Ribbon text: COURSE COMPLETION
            cb.beginText();
            cb.setFontAndSize(BaseFont.createFont(BaseFont.HELVETICA_BOLD, BaseFont.WINANSI, false), 13);
            cb.setColorFill(new Color(30, 58, 138));
            cb.showTextAligned(Element.ALIGN_CENTER, "COURSE", ribbonLeft + (ribbonWidth / 2f), ribbonTop - 40f, 0);
            cb.showTextAligned(Element.ALIGN_CENTER, "COMPLETION", ribbonLeft + (ribbonWidth / 2f), ribbonTop - 58f, 0);
            cb.endText();

            // Circular Stamp on the ribbon
            float stampCenterX = ribbonLeft + (ribbonWidth / 2f);
            float stampCenterY = ribbonTop - 150f;
            float stampRadius = 55f;

            // White stamp background
            cb.setColorFill(Color.WHITE);
            cb.circle(stampCenterX, stampCenterY, stampRadius);
            cb.fill();

            // Stamp border rings
            cb.setColorStroke(primaryBlue);
            cb.setLineWidth(2f);
            cb.circle(stampCenterX, stampCenterY, stampRadius);
            cb.stroke();

            cb.setLineWidth(0.8f);
            cb.circle(stampCenterX, stampCenterY, stampRadius - 5f);
            cb.stroke();

            // Inner blue solid circle for infinity / learning symbol
            cb.setColorFill(primaryBlue);
            cb.circle(stampCenterX, stampCenterY, 22f);
            cb.fill();

            // Stamp inner text / letters
            cb.beginText();
            cb.setFontAndSize(BaseFont.createFont(BaseFont.HELVETICA_BOLD, BaseFont.WINANSI, false), 18);
            cb.setColorFill(Color.WHITE);
            cb.showTextAligned(Element.ALIGN_CENTER, "EL", stampCenterX, stampCenterY - 6f, 0);

            // Stamp circular label text
            cb.setFontAndSize(BaseFont.createFont(BaseFont.HELVETICA_BOLD, BaseFont.WINANSI, false), 7.5f);
            cb.setColorFill(primaryBlue);
            cb.showTextAligned(Element.ALIGN_CENTER, "•  E D U L E A R N  •", stampCenterX, stampCenterY + 36f, 0);
            cb.showTextAligned(Element.ALIGN_CENTER, "VERIFIED CREDENTIAL", stampCenterX, stampCenterY - 44f, 0);
            cb.endText();

            // 3. Document text (Left Column)
            Font brandFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 36, primaryBlue);
            Font subHeaderFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, new Color(100, 116, 139));
            Font certTitleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, new Color(71, 85, 105));
            Font nameFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 26, new Color(15, 23, 42));
            Font bodyFont = FontFactory.getFont(FontFactory.HELVETICA, 10.5f, new Color(100, 116, 139));
            Font courseFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 22, new Color(15, 23, 42));
            Font descFont = FontFactory.getFont(FontFactory.HELVETICA, 10f, new Color(100, 116, 139));
            Font footerLabelFont = FontFactory.getFont(FontFactory.HELVETICA, 8.5f, new Color(100, 116, 139));
            Font footerValueFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9.5f, new Color(15, 23, 42));

            // Brand Header: "edulearn"
            Paragraph brandPara = new Paragraph("edulearn", brandFont);
            brandPara.setSpacingBefore(16);
            brandPara.setSpacingAfter(4);
            document.add(brandPara);

            // Subtitle
            Paragraph certSubtitle = new Paragraph("CERTIFICATE OF COMPLETION", certTitleFont);
            certSubtitle.setSpacingAfter(18);
            document.add(certSubtitle);

            // "THIS IS TO CERTIFY THAT"
            Paragraph intro = new Paragraph("THIS IS TO CERTIFY THAT", subHeaderFont);
            intro.setSpacingAfter(12);
            document.add(intro);

            // Student Name
            Paragraph namePara = new Paragraph(cert.getStudentName(), nameFont);
            namePara.setSpacingAfter(8);
            document.add(namePara);

            // "has successfully completed the online course"
            Paragraph completedText = new Paragraph("has successfully completed the online course and assessment for", bodyFont);
            completedText.setSpacingAfter(8);
            document.add(completedText);

            // Course Title (Coursera style large bold dark blue/black)
            Paragraph coursePara = new Paragraph(cert.getCourseTitle(), courseFont);
            coursePara.setSpacingAfter(8);
            document.add(coursePara);

            // Description / evaluation summary
            String descStr = "This certification confirms verified proficiency in " + cert.getExamTitle() +
                    " with a passing grade of " + cert.getGrade() + " (Score: " + cert.getScore() + "/" + cert.getTotalMarks() +
                    ", " + cert.getPercentage() + "%).";
            Paragraph descPara = new Paragraph(descStr, descFont);
            descPara.setSpacingAfter(36);
            document.add(descPara);

            // 4. Footer Section: Signatures & Verification Date
            // Left: Signature line, Right: Date of Completion & Verification ID
            float sigX = 55f;
            float sigY = 90f;

            // Signature line
            cb.setColorStroke(new Color(148, 163, 184));
            cb.setLineWidth(1f);
            cb.moveTo(sigX, sigY);
            cb.lineTo(sigX + 180f, sigY);
            cb.stroke();

            // Stylized Signature text
            cb.beginText();
            cb.setFontAndSize(BaseFont.createFont(BaseFont.TIMES_ITALIC, BaseFont.WINANSI, false), 18);
            cb.setColorFill(new Color(15, 23, 42));
            cb.showTextAligned(Element.ALIGN_LEFT, "EduLearn Board", sigX + 10f, sigY + 8f, 0);

            // Signer title
            cb.setFontAndSize(BaseFont.createFont(BaseFont.HELVETICA_BOLD, BaseFont.WINANSI, false), 9.5f);
            cb.setColorFill(new Color(15, 23, 42));
            cb.showTextAligned(Element.ALIGN_LEFT, "Academic Director", sigX, sigY - 14f, 0);

            cb.setFontAndSize(BaseFont.createFont(BaseFont.HELVETICA, BaseFont.WINANSI, false), 8.5f);
            cb.setColorFill(new Color(100, 116, 139));
            cb.showTextAligned(Element.ALIGN_LEFT, "EduLearn Learning & Assessment Platform", sigX, sigY - 26f, 0);

            // Right side: Completed on Date & Certificate ID
            float rightX = width - 60f;
            cb.setFontAndSize(BaseFont.createFont(BaseFont.HELVETICA, BaseFont.WINANSI, false), 9f);
            cb.setColorFill(new Color(100, 116, 139));
            cb.showTextAligned(Element.ALIGN_RIGHT, "Completed on", rightX, sigY + 12f, 0);

            cb.setFontAndSize(BaseFont.createFont(BaseFont.HELVETICA_BOLD, BaseFont.WINANSI, false), 11f);
            cb.setColorFill(new Color(15, 23, 42));
            cb.showTextAligned(Element.ALIGN_RIGHT, DATE_FORMAT.format(cert.getIssuedAt()), rightX, sigY - 4f, 0);

            cb.setFontAndSize(BaseFont.createFont(BaseFont.HELVETICA, BaseFont.WINANSI, false), 8f);
            cb.setColorFill(new Color(148, 163, 184));
            cb.showTextAligned(Element.ALIGN_RIGHT, "Certificate ID: " + cert.getCertificateNumber(), rightX, sigY - 22f, 0);
            cb.endText();

            document.close();
            return out.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate PDF e-certificate: " + e.getMessage(), e);
        }
    }

    private void drawCornerAccent(PdfContentByte cb, float x, float y) {
        cb.setColorStroke(new Color(44, 82, 130));
        cb.setLineWidth(1f);
        cb.rectangle(x, y, 8, 8);
        cb.stroke();
    }
}
