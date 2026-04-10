package com.example.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.IIOImage;
import javax.imageio.ImageIO;
import javax.imageio.ImageWriteParam;
import javax.imageio.ImageWriter;
import javax.imageio.stream.ImageOutputStream;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class CompressionController {

    @PostMapping("/compress")
    public ResponseEntity<Map<String, Object>> compressImage(
            @RequestParam("image") MultipartFile mf,
            @RequestParam("quality") float quality) {

        try {
            // Read original image
            BufferedImage originalImage = ImageIO.read(new ByteArrayInputStream(mf.getBytes()));
            if (originalImage == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid image file"));
            }

            // Prepare for compression
            // We use JPEG for DCT-based compression simulation
            Iterator<ImageWriter> writers = ImageIO.getImageWritersByFormatName("jpg");
            if (!writers.hasNext()) {
                throw new IllegalStateException("No writers found");
            }
            ImageWriter writer = writers.next();

            ByteArrayOutputStream compressedOutputStream = new ByteArrayOutputStream();
            ImageOutputStream ios = ImageIO.createImageOutputStream(compressedOutputStream);
            writer.setOutput(ios);

            ImageWriteParam param = writer.getDefaultWriteParam();
            if (param.canWriteCompressed()) {
                param.setCompressionMode(ImageWriteParam.MODE_EXPLICIT);
                // Quality is 0.0 to 1.0. We interpret 'quality' from frontend as 0-100? Or just 0.0-1.0.
                // Assuming frontend sends 0-100.
                float qualityFactor = quality / 100.0f;
                // Clamp to valid range
                qualityFactor = Math.max(0.0f, Math.min(1.0f, qualityFactor));
                param.setCompressionQuality(qualityFactor);
            }

            // In case the image has a transparent channel (PNG), it needs to be converted to RGB since JPEG doesn't support alpha channel.
            BufferedImage rgbImage = new BufferedImage(
                    originalImage.getWidth(),
                    originalImage.getHeight(),
                    BufferedImage.TYPE_INT_RGB);
            rgbImage.createGraphics().drawImage(originalImage, 0, 0, null);

            writer.write(null, new IIOImage(rgbImage, null, null), param);

            ios.close();
            compressedOutputStream.close();
            writer.dispose();

            byte[] compressedBytes = compressedOutputStream.toByteArray();
            long originalSize = mf.getSize();
            long compressedSize = compressedBytes.length;

            String base64Image = "data:image/jpeg;base64," + Base64.getEncoder().encodeToString(compressedBytes);

            Map<String, Object> response = new HashMap<>();
            response.put("originalSize", originalSize);
            response.put("compressedSize", compressedSize);
            response.put("imageStr", base64Image);

            return ResponseEntity.ok(response);

        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }
}
